/* The notebook page. Loads his notebook, lays the cells out in order, and runs
   them in the browser with the runner in notebook-runner.js.

   The engine takes several seconds to come up, so the page says exactly where
   it is the whole time and the Run buttons stay disabled until it is ready. */
import { loadNotebook, createRunner } from '../notebook-runner.js';
import { highlight } from './pyhl.js';

const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

const DATA = ['./HR_merged_Data_raw.csv', './HR_merged_Data_clean.csv', './Employee.csv'];
const WHEEL = './mlxtend-0.23.4-py3-none-any.whl';
const NOTEBOOK = './HR_attrition_final.ipynb';

const statusBox = $('#nb-status');
const barFill = $('#nb-bar-fill');
const warnBox = $('#nb-warn');
const runAllBtn = $('#nb-runall');
const hint = $('#nb-hint');

let cells = [];
let originals = [];
const extras = [];   /* cells he adds himself, kept for the all-code block */
let runner = null;
let ready = false;
let busy = false;
let readyWaiters = [];

/* A cell's Run is live from the first moment the page draws, so he can press
   it while the engine is still starting: the cell says it is waiting and then
   runs by itself when the engine is up. */
function whenReady() {
  return new Promise((resolve) => { if (ready) resolve(); else readyWaiters.push(resolve); });
}

/* ---------- status ---------- */
function setStage(n) {
  statusBox.querySelectorAll('.nb-state').forEach((p) => {
    p.classList.toggle('on', p.dataset.state === String(n));
  });
  statusBox.dataset.ready = n === 5 ? '1' : '0';
  statusBox.dataset.busy = n > 0 && n < 5 ? '1' : '0';
  barFill.style.width = n === 5 ? '100%' : Math.round((n / 5) * 100) + '%';
}

function engineError(err) {
  statusBox.querySelectorAll('.nb-state').forEach((p) => {
    p.classList.toggle('on', p.dataset.state === 'err');
  });
  statusBox.dataset.ready = '0';
  statusBox.dataset.busy = '0';
  warnBox.hidden = false;
  warnBox.textContent = String(err && err.message ? err.message : err);
  hint.textContent = 'Run stays off while the engine cannot start';
}

function setReady(on) {
  ready = on;
  document.querySelectorAll('.nb-run').forEach((b) => { b.disabled = false; });
  if (on) { const w = readyWaiters; readyWaiters = []; w.forEach((fn) => fn()); }
  runAllBtn.disabled = !on;
  hint.textContent = on ? 'Ready' : 'Run turns on when the engine is ready';
}

function retranslate() {
  try { if (window.DM_I18N) window.DM_I18N.apply(document.documentElement.getAttribute('lang') === 'ar'); } catch (e) {}
}

/* ---------- cells ---------- */
function markdownToHtml(src) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = (s) => esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  const lines = src.split('\n');
  let out = '';
  let list = false;
  const closeList = () => { if (list) { out += '</ul>'; list = false; } };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { closeList(); continue; }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) { closeList(); out += '<h3 dir="auto">' + inline(h[2]) + '</h3>'; continue; }
    const li = line.match(/^[-*]\s+(.*)$/);
    if (li) { if (!list) { out += '<ul>'; list = true; } out += '<li dir="auto">' + inline(li[1]) + '</li>'; continue; }
    closeList();
    out += '<p dir="auto">' + inline(line) + '</p>';
  }
  closeList();
  return out;
}

function renderCells() {
  const host = $('#nb-cells');
  host.innerHTML = '';
  extras.length = 0;
  cells.forEach((cell, i) => {
    if (cell.type === 'markdown') {
      const card = el('div', 'nb-cell');
      card.dataset.index = String(i);
      const note = el('div', 'nb-note');
      note.dataset.note = String(i);
      note.innerHTML = markdownToHtml(noteSource(cell));
      card.appendChild(note);
      host.appendChild(card);
      return;
    }
    host.appendChild(makeCodeCell(cell.source, false));
  });
  const addRow = el('div', 'nb-add');
  const addBtn = el('button', 'nb-btn nb-add-btn', 'New Cell');
  addBtn.type = 'button';
  addBtn.setAttribute('aria-label', 'Add a cell at the end');
  addBtn.addEventListener('click', () => addCell(null));
  addRow.appendChild(addBtn);
  host.appendChild(addRow);
  renumber();
  document.querySelectorAll('.nb-reset').forEach((b) => { b.disabled = false; });
  applyNotes();
  retranslate();
}

/* One code cell: the head with its three buttons, the code, its output.
   The code is a textarea so it stays editable, with a coloured copy of the
   same text underneath it; the textarea's own letters are transparent, so what
   you read is the coloured copy and what you type goes into the textarea. */
function makeCodeCell(source, isExtra) {
  const card = el('div', 'nb-cell');

  const head = el('div', 'nb-cell-head');
  head.appendChild(el('span', 'nb-cell-no', 'In [1]'));
  head.appendChild(el('p', 'nb-cell-title', firstComment(source) || 'Python'));

  const tools = el('div', 'nb-cell-tools');
  const run = el('button', 'nb-btn nb-run', 'Run');
  run.type = 'button';
  run.disabled = false;
  run.setAttribute('aria-label', 'Run this cell');
  const add = el('button', 'nb-btn nb-add-one', 'New Cell');
  add.type = 'button';
  add.setAttribute('aria-label', 'Add a cell after this one');
  const reset = el('button', 'nb-btn nb-reset', 'Reset');
  reset.type = 'button';
  reset.setAttribute('aria-label', 'Restore this cell to its original text');
  const del = el('button', 'nb-btn nb-del');
  del.type = 'button';
  del.setAttribute('aria-label', 'Remove this cell');
  del.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9.5 4.5h5"/><path d="M6.5 7l1 12.5h9L17.5 7"/><path d="M10 11v5.5"/><path d="M14 11v5.5"/></svg>';
  tools.appendChild(run);
  tools.appendChild(add);
  tools.appendChild(reset);
  tools.appendChild(del);
  head.appendChild(tools);
  card.appendChild(head);

  const wrap = el('div', 'nb-code-wrap');
  const pre = el('pre', 'nb-hl');
  pre.setAttribute('aria-hidden', 'true');
  pre.appendChild(el('code'));
  const area = el('textarea', 'nb-code');
  area.spellcheck = false;
  area.wrap = 'soft';
  area.value = source;
  area.rows = Math.min(24, Math.max(3, source.split('\n').length));
  wrap.appendChild(pre);
  wrap.appendChild(area);
  card.appendChild(wrap);

  const out = el('div', 'nb-out');
  card.appendChild(out);

  paint(area);

  area.addEventListener('input', () => {
    area.rows = Math.min(24, Math.max(3, area.value.split('\n').length));
    paint(area);
    queueAllCode();
  });
  area.addEventListener('scroll', () => syncScroll(area));
  run.addEventListener('click', () => runOne(card));
  add.addEventListener('click', () => addCell(card));
  del.addEventListener('click', () => {
    const extra = extras.indexOf(area);
    if (extra >= 0) extras.splice(extra, 1);
    card.remove();
    renumber();
    renderAllCode();
    retranslate();
  });
  reset.addEventListener('click', () => {
    area.value = source;
    area.rows = Math.min(24, Math.max(3, source.split('\n').length));
    out.innerHTML = '';
    paint(area);
    queueAllCode();
  });

  if (isExtra) extras.push(area);
  return card;
}

function paint(area) {
  const pre = area.parentNode.querySelector('.nb-hl code');
  if (pre) pre.innerHTML = highlight(area.value);
}

function syncScroll(area) {
  const pre = area.parentNode.querySelector('.nb-hl');
  if (!pre) return;
  pre.scrollTop = area.scrollTop;
  pre.scrollLeft = area.scrollLeft;
}

function renumber() {
  let n = 0;
  document.querySelectorAll('#nb-cells .nb-cell').forEach((card) => {
    const area = card.querySelector('.nb-code');
    if (!area) return;
    n += 1;
    const no = card.querySelector('.nb-cell-no');
    if (no) no.textContent = 'In [' + n + ']';
    area.setAttribute('aria-label', 'Cell ' + n + ' code');
  });
}

function addCell(afterCard) {
  const host = $('#nb-cells');
  const node = makeCodeCell('', true);
  const addRow = host.querySelector('.nb-add');
  if (afterCard && afterCard.parentNode === host) afterCard.after(node);
  else host.insertBefore(node, addRow);
  renumber();
  renderAllCode();
  retranslate();
  const area = node.querySelector('.nb-code');
  area.focus();
  node.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function currentLang() {
  return document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
}

function noteSource(cell) {
  if (currentLang() === 'ar' && window.NB_NOTES_AR && window.NB_NOTES_AR[cell.index]) {
    return window.NB_NOTES_AR[cell.index];
  }
  return cell.source;
}

function applyNotes() {
  document.querySelectorAll('[data-note]').forEach((node) => {
    const i = Number(node.dataset.note);
    const cell = cells[i];
    if (!cell) return;
    node.innerHTML = markdownToHtml(noteSource(cell));
  });
}

function firstComment(src) {
  const line = src.split('\n').find((l) => l.trim().startsWith('#'));
  return line ? line.replace(/^#+\s*/, '').trim() : '';
}

function renderAllCode() {
  const pre = $('#nb-allcode').querySelector('code');
  const parts = [];
  let n = 0;
  document.querySelectorAll('#nb-cells .nb-cell').forEach((card) => {
    const area = card.querySelector('.nb-code');
    if (!area) return;
    const body = area.value.replace(/\s+$/, '');
    if (!body) return;
    n += 1;
    parts.push('# ---- cell ' + n + ' ' + '-'.repeat(Math.max(4, 58 - String(n).length)) + '\n' + body);
  });
  pre.innerHTML = highlight(parts.join('\n\n'));
}

let allCodeTimer = 0;
function queueAllCode() {
  clearTimeout(allCodeTimer);
  allCodeTimer = setTimeout(renderAllCode, 220);
}

/* ---------- running ---------- */
function showResult(box, r) {
  box.innerHTML = '';
  if (r.stdout) box.appendChild(el('pre', 'nb-out-text', r.stdout));
  if (r.html) {
    const d = el('div', 'nb-out-html');
    d.innerHTML = r.html;
    box.appendChild(d);
  } else if (r.text) {
    box.appendChild(el('pre', 'nb-out-text', r.text));
  }
  (r.images || []).forEach((src) => {
    const img = el('img', 'nb-out-img');
    img.src = src;
    img.alt = 'Figure drawn by this cell';
    box.appendChild(img);
  });
  if (r.stderr && !r.ename) box.appendChild(el('pre', 'nb-out-text nb-out-err', r.stderr));
  if (r.ename) box.appendChild(el('pre', 'nb-out-text nb-out-err', r.error || r.ename));
  if (!box.children.length) box.appendChild(el('p', 'nb-out-empty', 'No output.'));
  box.appendChild(el('p', 'nb-out-ms', r.ms + ' ms'));
  retranslate();
}

async function runOne(card) {
  if (busy) return;
  const area = card.querySelector('.nb-code');
  const out = card.querySelector('.nb-out');
  const runBtn = card.querySelector('.nb-run');
  if (!ready) {
    out.innerHTML = '';
    out.appendChild(el('p', 'nb-out-empty nb-out-wait', 'Waiting for the Python engine to finish starting…'));
    await whenReady();
    out.innerHTML = '';
  }
  busy = true;
  card.classList.add('is-running');
  runBtn.disabled = true;
  out.innerHTML = '';
  try {
    const r = await runner.runCell(area.value);
    showResult(out, r);
  } catch (e) {
    out.innerHTML = '';
    out.appendChild(el('pre', 'nb-out-text nb-out-err', String(e && e.message ? e.message : e)));
  }
  card.classList.remove('is-running');
  runBtn.disabled = false;
  busy = false;
}

async function runAll() {
  if (!ready || busy) return;
  busy = true;
  runAllBtn.disabled = true;
  document.querySelectorAll('.nb-run').forEach((b) => { b.disabled = true; });
  const cards = [...document.querySelectorAll('.nb-cell')].filter((c) => c.querySelector('.nb-code'));
  for (const card of cards) {
    const area = card.querySelector('.nb-code');
    const out = card.querySelector('.nb-out');
    card.classList.add('is-running');
    card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    out.innerHTML = '';
    try {
      const r = await runner.runCell(area.value);
      showResult(out, r);
    } catch (e) {
      out.appendChild(el('pre', 'nb-out-text nb-out-err', String(e && e.message ? e.message : e)));
    }
    card.classList.remove('is-running');
    await new Promise((r) => setTimeout(r, 30));
  }
  busy = false;
  setReady(true);
}

runAllBtn.addEventListener('click', runAll);

const addTop = $('#nb-add-top');
if (addTop) addTop.addEventListener('click', () => addCell(null));

/* ---------- boot ---------- */
async function boot() {
  setStage(0);
  let nb;
  try {
    const res = await fetch(NOTEBOOK);
    if (!res.ok) throw new Error('the notebook did not load (' + res.status + ')');
    nb = await res.json();
  } catch (e) {
    engineError(e);
    return;
  }
  cells = loadNotebook(nb);
  originals = cells.map((c) => c.source);
  renderCells();
  renderAllCode();
  setStage(1);

  /* Read each data file once, whole, with the cache bypassed. This does two
     jobs: it finds a file that is not there before the engine starts, and it
     replaces any stale partial entry a browser may be holding for that URL,
     so the runner's own fetch gets the real bytes and not a fragment. */
  const present = [];
  const missing = [];
  for (const url of DATA) {
    const name = url.replace('./', '');
    try {
      const r = await fetch(url, { cache: 'reload' });
      if (!r.ok) { missing.push(name); continue; }
      const buf = await r.arrayBuffer();
      if (buf.byteLength < 1024) missing.push(name); else present.push(url);
    } catch (e) {
      missing.push(name);
    }
  }
  if (missing.length) {
    warnBox.hidden = false;
    warnBox.textContent = 'These data files are not in the folder next to this page: ' + missing.join(', ') + '. The cells that read them will fail until they are.';
  }

  try {
    runner = await createRunner({
      wheelUrls: [WHEEL],
      dataFiles: present,
      onStatus: (text) => {
        const t = String(text).toLowerCase();
        if (t.indexOf('python runtime') >= 0) setStage(1);
        else if (t.indexOf('numpy') >= 0 || t.indexOf('stack') >= 0) setStage(2);
        else if (t.indexOf('installing') >= 0) setStage(3);
        else if (t.indexOf('data files') >= 0) setStage(4);
        else if (t.indexOf('ready') >= 0) setStage(5);
      },
    });
    setStage(5);
    setReady(true);
  } catch (e) {
    engineError(e);
  }
}

new MutationObserver(applyNotes).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

boot();
