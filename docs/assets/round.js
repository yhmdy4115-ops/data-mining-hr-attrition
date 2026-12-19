/* The round. Plain DOM, no libraries: the page has to work offline on a
   projector, and every number it shows comes from play-data.js, which was
   exported from the notebook's own pipeline. */
(function () {
  var D = window.PLAY || PLAY;
  var TRI = D.triage;
  var N = TRI.length;
  var P = D.threshold.p;
  var Y = D.threshold.y;

  var calls = [];      // 0 = stays, 1 = leaves
  var at = 0;
  var open = false;

  function id(x) { return document.getElementById(x); }
  function pct(x) { return (100 * x).toFixed(1) + '%'; }
  function ratio(a, b) { return b ? (a / b).toFixed(2) : '—'; }

  var PHASES = ['p-brief', 'p-call', 'p-result', 'p-lab', 'p-debrief'];
  function phase(show) {
    PHASES.forEach(function (p) { id(p).classList.toggle('hidden', p !== show); });
    window.scrollTo(0, 0);
  }

  /* ---------- the card ---------- */

  function attr(label, value, key) {
    var d = document.createElement('div');
    d.className = 'attr' + (key ? ' key' : '');
    var t = document.createElement('dt');
    t.textContent = label;
    var v = document.createElement('dd');
    v.textContent = value;
    d.appendChild(t);
    d.appendChild(v);
    return d;
  }

  function money(n) { return '$' + n.toLocaleString('en-US'); }

  function drawCard() {
    var e = TRI[at];
    id('emp-name').textContent = e.name;
    id('emp-sub').textContent = e.role + ' in ' + e.dept + ', age ' + e.age;
    id('emp-step').textContent = (at + 1) + ' / ' + N;
    id('call-kicker').textContent = 'Employee ' + (at + 1) + ' of ' + N;

    var box = id('emp-attrs');
    box.innerHTML = '';
    box.appendChild(attr('Years at the company', e.tenure));
    box.appendChild(attr('Years since last promotion', e.promo, true));
    box.appendChild(attr('Works overtime', e.overtime, true));
    box.appendChild(attr('Stock option level', e.stock, true));
    box.appendChild(attr('Training gap', e.gap.toFixed(2), true));
    box.appendChild(attr('Salary', money(e.salary)));
    box.appendChild(attr('Distance from home', e.dist + ' km'));
    box.appendChild(attr('Marital status', e.marital));
    box.appendChild(attr('Business travel', e.travel));

    id('choices').classList.remove('hidden');
    id('verdict').classList.remove('show');
    var card = id('card');
    card.classList.remove('enter');
    void card.offsetWidth;
    card.classList.add('enter');
    open = false;
  }

  /* ---------- the matrix ---------- */

  function counts() {
    var c = { tn: 0, fp: 0, fn: 0, tp: 0 };
    calls.forEach(function (call, i) {
      var y = TRI[i].y;
      if (call === 1 && y === 1) c.tp++;
      else if (call === 1 && y === 0) c.fp++;
      else if (call === 0 && y === 1) c.fn++;
      else c.tn++;
    });
    return c;
  }

  function paintMatrix(prefix, c) {
    id(prefix + '-tn').querySelector('b').textContent = c.tn;
    id(prefix + '-fp').querySelector('b').textContent = c.fp;
    id(prefix + '-fn').querySelector('b').textContent = c.fn;
    id(prefix + '-tp').querySelector('b').textContent = c.tp;
  }

  function pop(prefix, which) {
    var el = id(prefix + '-' + which);
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
  }

  function paintCalls() {
    var c = counts();
    paintMatrix('c', c);
    id('r-prec').textContent = ratio(c.tp, c.tp + c.fp);
    id('r-rec').textContent = ratio(c.tp, c.tp + c.fn);
    id('calls-made').textContent = calls.length + ' of ' + N;
  }

  function drawDots() {
    var box = id('dots');
    box.innerHTML = '';
    for (var i = 0; i < N; i++) {
      var d = document.createElement('span');
      d.className = 'dot';
      if (i < calls.length) d.className += (calls[i] === TRI[i].y) ? ' ok' : ' bad';
      else if (i === calls.length) d.className += ' now';
      box.appendChild(d);
    }
  }

  /* ---------- one call ---------- */

  function recordFacts(e) {
    var f = [];
    if (e.overtime === 'Yes') f.push('works overtime (34.1% of them left)');
    if (e.stock === 0) f.push('holds no stock options (27.7% left)');
    if (e.tenure <= 1) f.push('is in the first year (69.1% left)');
    if (!f.length) return 'None of the three warning signs the record keeps pointing at: no overtime, stock options held, past the first year.';
    if (f.length === 1) return 'This record ' + f[0] + '.';
    return 'This record ' + f[0] + ' and ' + f[1] + '.';
  }

  function call(pick) {
    if (open) return;
    open = true;
    var e = TRI[at];
    calls.push(pick);

    var right = pick === e.y;
    var line = id('verdict-line');
    line.className = 'line ' + (right ? 'right' : 'wrong');
    var truth = e.y === 1 ? 'Left.' : 'Stayed.';
    var said = pick === 1 ? 'leaves' : 'stays';
    line.innerHTML = '<em>' + truth + '</em> You called “' + said + '”. ' + (right ? 'Right.' : 'Wrong.');

    var treeCall = e.p >= 0.5 ? 'leaves' : 'stays';
    id('verdict-note').innerHTML =
      'The tree called <b>' + treeCall + '</b>, probability ' + e.p.toFixed(2) + '. ' + recordFacts(e);

    id('choices').classList.add('hidden');
    id('verdict').classList.add('show');
    id('next').textContent = (at === N - 1) ? 'See the round' : 'Next employee';

    paintCalls();
    drawDots();
    pop('c', pick === 1 ? (e.y === 1 ? 'tp' : 'fp') : (e.y === 1 ? 'fn' : 'tn'));
  }

  function next() {
    if (at < N - 1) { at++; drawCard(); return; }
    finish();
  }

  /* ---------- end of round ---------- */

  function scoreOf(key, test) {
    var n = 0;
    TRI.forEach(function (e) { if (test(e)) n++; });
    return n;
  }

  function finish() {
    var c = counts();
    paintMatrix('r', c);
    id('res-score').textContent = c.tn + c.tp;
    var left = TRI.filter(function (e) { return e.y === 1; }).length;
    var stayed = N - left;
    var parts = [];
    parts.push('You caught ' + c.tp + ' of the ' + left + ' who left and flagged ' + c.fp + ' of the ' + stayed + ' who stayed.');
    if (c.tp + c.fp === 0) parts.push('You never flagged anyone, so you found nobody who left.');
    if (c.fp === 0 && c.tp > 0) parts.push('No false alarms at all.');
    id('res-line').textContent = parts.join(' ');

    id('m-tree').textContent = scoreOf('tree', function (e) { return (e.p >= 0.5 ? 1 : 0) === e.y; }) + ' of ' + N;
    id('m-knn').textContent = scoreOf('knn', function (e) { return e.k === e.y; }) + ' of ' + N;
    id('m-gnb').textContent = scoreOf('gnb', function (e) { return e.g === e.y; }) + ' of ' + N;

    phase('p-result');
  }

  /* ---------- threshold ---------- */

  var MAXP = Math.max.apply(null, P);

  function threshold(t) {
    var c = { tn: 0, fp: 0, fn: 0, tp: 0 };
    for (var i = 0; i < P.length; i++) {
      var said = P[i] >= t ? 1 : 0;
      if (said === 1 && Y[i] === 1) c.tp++;
      else if (said === 1) c.fp++;
      else if (Y[i] === 1) c.fn++;
      else c.tn++;
    }
    return c;
  }

  function drawLab() {
    var t = parseFloat(id('thr').value);
    var c = threshold(t);
    id('thr-out').textContent = t.toFixed(2);
    paintMatrix('l', c);
    id('l-prec').textContent = ratio(c.tp, c.tp + c.fp);
    id('l-rec').textContent = ratio(c.tp, c.tp + c.fn);
    id('l-acc').textContent = pct((c.tp + c.tn) / P.length);
    id('l-caught').textContent = c.tp + ' of 59';
    id('l-flag').textContent = c.fp + ' of 259';
    id('l-count').textContent = (c.tp + c.fp) + ' of 318 flagged';

    var note;
    if (t > MAXP) {
      note = 'Nobody is flagged. No false alarms, and no leaver found: the model is right 81.4% of the time and useless at the job it was built for.';
    } else if (t <= 0.05) {
      note = 'Everyone is flagged. All 59 leavers are caught, and so are 259 people who were going to stay: a list that is the whole payroll.';
    } else if (t >= 0.49 && t <= 0.51) {
      note = 'This is the notebook\'s cut. 51 of the 59 leavers are caught and 43 of the 259 who stayed are flagged: the tree\'s 84.0% accuracy, 0.54 precision, 0.86 recall.';
    } else {
      note = 'Catching ' + c.tp + ' of the 59 leavers costs ' + c.fp + ' false alarms among the 259 who stayed.';
    }
    id('l-note').textContent = note;
  }

  /* ---------- wiring ---------- */

  id('start').addEventListener('click', function () {
    phase('p-call');
    drawCard();
    drawDots();
    paintCalls();
  });

  id('b-leave').addEventListener('click', function () { call(1); });
  id('b-stay').addEventListener('click', function () { call(0); });
  id('next').addEventListener('click', next);

  id('to-lab').addEventListener('click', function () {
    phase('p-lab');
    drawLab();
  });
  id('to-debrief').addEventListener('click', function () { phase('p-debrief'); });
  id('thr').addEventListener('input', drawLab);

  document.addEventListener('keydown', function (ev) {
    if (id('p-call').classList.contains('hidden')) return;
    var k = ev.key.toLowerCase();
    if (!open && (k === 'l' || k === 'arrowleft')) { call(1); ev.preventDefault(); }
    else if (!open && (k === 's' || k === 'arrowright')) { call(0); ev.preventDefault(); }
    else if (open && (k === 'enter' || k === ' ')) { next(); ev.preventDefault(); }
  });
})();
