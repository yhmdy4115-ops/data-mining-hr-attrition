/* The notebook page. Loads his notebook, lays the cells out in order, and runs
   them in the browser with the runner in notebook-runner.js.

   The engine takes several seconds to come up, so the page says exactly where
   it is the whole time and the Run buttons stay disabled until it is ready. */
import { loadNotebook, createRunner } from '../notebook-runner.js';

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
let runner = null;
let ready = false;
let busy = false;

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
  document.querySelectorAll('.nb-run').forEach((b) => { b.disabled = !on; });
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
  let codeNo = 0;
  cells.forEach((cell, i) => {
    const card = el('div', 'nb-cell');
    card.dataset.index = String(i);
    if (cell.type === 'markdown') {
      const note = el('div', 'nb-note');
      note.dataset.note = String(i);
      note.innerHTML = markdownToHtml(noteSource(cell));
      card.appendChild(note);
      host.appendChild(card);
      return;
    }
    codeNo += 1;
    const head = el('div', 'nb-cell-head');
    head.appendChild(el('span', 'nb-cell-no', 'In [' + codeNo + ']'));
    const title = el('p', 'nb-cell-title', firstComment(cell.source) || 'Python');
    head.appendChild(title);
    const tools = el('div', 'nb-cell-tools');
    const run = el('button', 'nb-btn nb-run', 'Run');
    run.type = 'button';
    run.disabled = true;
    run.setAttribute('aria-label', 'Run this cell');
    const reset = el('button', 'nb-btn nb-reset', 'Reset');
    reset.type = 'button';
    reset.disabled = true;
    reset.setAttribute('aria-label', 'Restore this cell to its original text');
    tools.appendChild(run);
    tools.appendChild(reset);
    head.appendChild(tools);
    card.appendChild(head);

    const area = el('textarea', 'nb-code');
    area.spellcheck = false;
    area.setAttribute('aria-label', 'Cell ' + codeNo + ' code');
    area.value = cell.source;
    area.rows = Math.min(24, Math.max(3, cell.source.split('\n').length));
    area.addEventListener('input', () => { area.rows = Math.min(24, Math.max(3, area.value.split('\n').length)); });
    card.appendChild(area);

    const out = el('div', 'nb-out');
    card.appendChild(out);

    run.addEventListener('click', () => runOne(card));
    reset.addEventListener('click', () => {
      area.value = originals[i];
      area.rows = Math.min(24, Math.max(3, originals[i].split('\n').length));
      out.innerHTML = '';
    });
    host.appendChild(card);
  });
  document.querySelectorAll('.nb-reset').forEach((b) => { b.disabled = false; });
  applyNotes();
  retranslate();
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
  let n = 0;
  const parts = [];
  for (const c of cells) {
    if (c.type !== 'code') continue;
    n += 1;
    parts.push('# ---- cell ' + n + ' ' + '-'.repeat(Math.max(4, 58 - String(n).length)) + '\n' + c.source.replace(/\s+$/, ''));
  }
  pre.textContent = parts.join('\n\n');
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
  if (!ready || busy) return;
  const i = Number(card.dataset.index);
  const area = card.querySelector('.nb-code');
  const out = card.querySelector('.nb-out');
  const runBtn = card.querySelector('.nb-run');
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
