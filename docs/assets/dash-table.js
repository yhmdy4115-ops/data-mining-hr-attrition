/* The dashboard's interactive table: nine inputs, the same fitted tree from
   the notebook, and an answer that updates as you type. No server. */
(function () {
  var form = document.getElementById('dt-prob');
  if (!form || typeof window.walk !== 'function' || !window.TREE) return;

  var FIELDS = [
    ['dt-ysp', 'YearsSinceLastPromotion'],
    ['dt-yac', 'YearsAtCompany'],
    ['dt-offered', 'TrainingOpportunitiesWithinYear'],
    ['dt-taken', 'TrainingOpportunitiesTaken'],
    ['dt-education', 'Education'],
    ['dt-distance', 'DistanceFromHome'],
    ['dt-satisfaction', 'JobSatisfaction'],
    ['dt-stock', 'StockOptionLevel']
  ];

  function num(id, fallback) {
    var el = document.getElementById(id);
    if (!el) return fallback;
    var v = parseFloat(el.value);
    return isNaN(v) ? fallback : v;
  }

  function row() {
    var r = {}, k;
    for (k in TREE.defaults) { if (TREE.defaults.hasOwnProperty(k)) r[k] = TREE.defaults[k]; }
    for (var i = 0; i < FIELDS.length; i++) {
      var id = FIELDS[i][0], key = FIELDS[i][1];
      var el = document.getElementById(id);
      var fallback = TREE.defaults.hasOwnProperty(key) ? TREE.defaults[key] : 0;
      r[key] = num(id, fallback);
      if (el) {
        var min = parseFloat(el.min), max = parseFloat(el.max);
        if (!isNaN(min) && r[key] < min) r[key] = min;
        if (!isNaN(max) && r[key] > max) r[key] = max;
      }
    }
    var ot = document.getElementById('dt-overtime');
    r['OverTime_Yes'] = ot && ot.value === 'yes' ? 1 : 0;
    r['TrainingGap'] = r['TrainingOpportunitiesWithinYear'] - r['TrainingOpportunitiesTaken'];
    return r;
  }

  var LABELS = {
    'YearsSinceLastPromotion': 'Years since last promotion',
    'YearsAtCompany': 'Years at the company',
    'TrainingOpportunitiesWithinYear': 'Trainings offered',
    'TrainingOpportunitiesTaken': 'Trainings taken',
    'TrainingGap': 'Training gap (offered minus taken)',
    'Education': 'Education level',
    'DistanceFromHome': 'Distance from home',
    'JobSatisfaction': 'Job satisfaction',
    'StockOptionLevel': 'Stock option level',
    'OverTime_Yes': 'Works overtime'
  };

  var AR_LABELS = {
    'Years since last promotion': 'سنوات منذ آخر ترقية',
    'Years at the company': 'السنوات في الشركة',
    'Trainings offered': 'الدورات المعروضة',
    'Trainings taken': 'الدورات المأخوذة',
    'Training gap (offered minus taken)': 'فجوة التدريب (المعروض ناقص المأخوذ)',
    'Education level': 'مستوى التعليم',
    'Distance from home': 'المسافة من المنزل',
    'Job satisfaction': 'الرضا الوظيفي',
    'Stock option level': 'مستوى حقوق الأسهم',
    'Works overtime': 'يعمل إضافياً'
  };

  function fmt(p) { return (Math.round(p * 1000) / 1000).toFixed(3); }

  function render() {
    var r = row();
    var out = walk(r);
    document.getElementById('dt-prob').textContent = fmt(out.p);
    document.getElementById('dt-line').textContent = out.p > 0.5 ? 'Predicted to leave' : 'Predicted to stay';
    document.getElementById('dt-gap').textContent = r['TrainingGap'];
    var first = out.path && out.path[0];
    var why = document.getElementById('dt-why');
    var ar = document.documentElement.getAttribute('lang') === 'ar';
    if (why && first) {
      var label = (ar ? AR_LABELS[first.label] : null) || LABELS[first.label] || first.label;
      if (ar) {
        why.textContent = label + ' = ' + first.value + '، ' +
          (first.dir === 'left' ? 'عند أو أقل من ' : 'أعلى من ') + first.threshold +
          '، اذهب ' + (first.dir === 'left' ? 'يساراً' : 'يميناً');
      } else {
        why.textContent = label + ' = ' + first.value + ', ' +
          (first.dir === 'left' ? 'at or below ' : 'above ') + first.threshold + ', go ' + first.dir;
      }
    }
    if (window.DM_I18N && ar) window.DM_I18N.apply(true);
  }

  var ids = FIELDS.map(function (f) { return f[0]; }).concat(['dt-overtime']);
  ids.forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', render);
    el.addEventListener('change', render);
  });

  var reset = document.getElementById('dt-reset');
  if (reset) {
    reset.addEventListener('click', function () {
      var start = { 'dt-ysp': 1, 'dt-yac': 2, 'dt-offered': 2, 'dt-taken': 1, 'dt-education': 3, 'dt-distance': 8, 'dt-satisfaction': 4, 'dt-stock': 0 };
      for (var k in start) { if (start.hasOwnProperty(k)) { var el = document.getElementById(k); if (el) el.value = start[k]; } }
      var ot = document.getElementById('dt-overtime');
      if (ot) ot.value = 'no';
      render();
    });
  }

  document.addEventListener('langchange', function () { setTimeout(render, 0); });
  render();
})();
