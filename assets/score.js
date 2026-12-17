/* The fitted decision tree from HR_attrition_final.ipynb, exported as its own
   splits and leaf values, and evaluated here in the browser. */
var TREE = {
"features":[
"Age",
"DistanceFromHome",
"Education",
"Salary",
"StockOptionLevel",
"YearsAtCompany",
"YearsInMostRecentRole",
"YearsSinceLastPromotion",
"YearsWithCurrManager",
"SelfRating",
"ManagerRating",
"EnvironmentSatisfaction",
"JobSatisfaction",
"RelationshipSatisfaction",
"WorkLifeBalance",
"TrainingOpportunitiesWithinYear",
"TrainingOpportunitiesTaken",
"TrainingGap",
"BusinessTravel_No Travel",
"BusinessTravel_Some Travel",
"Department_Sales",
"Department_Technology",
"JobRole_Data Scientist",
"JobRole_Engineering Manager",
"JobRole_HR Business Partner",
"JobRole_HR Executive",
"JobRole_HR Manager",
"JobRole_Machine Learning Engineer",
"JobRole_Manager",
"JobRole_Recruiter",
"JobRole_Sales Executive",
"JobRole_Sales Representative",
"JobRole_Senior Software Engineer",
"JobRole_Software Engineer",
"MaritalStatus_Married",
"MaritalStatus_Single",
"OverTime_Yes"
],
"nodes":[
{
"f":7,
"t":1.5,
"l":1,
"r":12,
"n":953
},
{
"f":17,
"t":1.9399999976158142,
"l":2,
"r":9,
"n":235
},
{
"f":16,
"t":1.725000023841858,
"l":3,
"r":6,
"n":202
},
{
"f":15,
"t":1.2900000214576721,
"l":4,
"r":5,
"n":176
},
{
"p":0.0,
"n":17
},
{
"p":0.93054,
"n":159
},
{
"f":25,
"t":0.5,
"l":7,
"r":8,
"n":26
},
{
"p":0.0,
"n":25
},
{
"p":0.0,
"n":1
},
{
"f":2,
"t":1.5,
"l":10,
"r":11,
"n":33
},
{
"p":0.0,
"n":3
},
{
"p":0.0,
"n":30
},
{
"f":36,
"t":0.5,
"l":13,
"r":20,
"n":718
},
{
"f":5,
"t":6.5,
"l":14,
"r":17,
"n":526
},
{
"f":12,
"t":3.049999952316284,
"l":15,
"r":16,
"n":245
},
{
"p":0.040183,
"n":105
},
{
"p":0.406061,
"n":140
},
{
"f":9,
"t":3.415000081062317,
"l":18,
"r":19,
"n":281
},
{
"p":0.42051,
"n":7
},
{
"p":0.031021,
"n":274
},
{
"f":1,
"t":26.5,
"l":21,
"r":24,
"n":192
},
{
"f":10,
"t":3.2100000381469727,
"l":22,
"r":23,
"n":116
},
{
"p":0.219298,
"n":33
},
{
"p":0.677338,
"n":83
},
{
"f":13,
"t":3.7450000047683716,
"l":25,
"r":26,
"n":76
},
{
"p":0.078656,
"n":52
},
{
"p":0.533967,
"n":24
}
],
"defaults":{
"Age":27,
"DistanceFromHome":8,
"Education":3,
"Salary":58000,
"StockOptionLevel":0,
"YearsAtCompany":2,
"YearsInMostRecentRole":1,
"YearsSinceLastPromotion":1,
"YearsWithCurrManager":1,
"SelfRating":4,
"ManagerRating":4,
"EnvironmentSatisfaction":4,
"JobSatisfaction":4,
"RelationshipSatisfaction":3,
"WorkLifeBalance":3,
"TrainingOpportunitiesWithinYear":2,
"TrainingOpportunitiesTaken":1,
"TrainingGap":1,
"BusinessTravel_No Travel":0,
"BusinessTravel_Some Travel":1,
"Department_Sales":0,
"Department_Technology":1,
"JobRole_Data Scientist":0,
"JobRole_Engineering Manager":0,
"JobRole_HR Business Partner":0,
"JobRole_HR Executive":0,
"JobRole_HR Manager":0,
"JobRole_Machine Learning Engineer":0,
"JobRole_Manager":0,
"JobRole_Recruiter":0,
"JobRole_Sales Executive":0,
"JobRole_Sales Representative":0,
"JobRole_Senior Software Engineer":0,
"JobRole_Software Engineer":1,
"MaritalStatus_Married":0,
"MaritalStatus_Single":1,
"OverTime_Yes":0
}
};

var LABELS = {"DistanceFromHome": "Distance from home", "Education": "Education level", "YearsAtCompany": "Years at the company", "YearsSinceLastPromotion": "Years since last promotion", "SelfRating": "Self rating", "ManagerRating": "Manager rating", "JobSatisfaction": "Job satisfaction", "RelationshipSatisfaction": "Relationship satisfaction", "TrainingOpportunitiesWithinYear": "Trainings offered", "TrainingOpportunitiesTaken": "Trainings taken", "TrainingGap": "Training gap (offered minus taken)", "JobRole_HR Executive": "Job role: HR executive", "OverTime_Yes": "Works overtime"};

var BOOL = { 'OverTime_Yes': 1, 'JobRole_HR Executive': 1 };

function fmtNum(x) {
  var r = Math.round(x * 100) / 100;
  return String(r);
}

function fmtProb(p) {
  var s = p.toFixed(3).replace(/0+$/, '');
  if (s.charAt(s.length - 1) === '.') s = s + '0';
  return s;
}

function walk(row) {
  var i = 0, path = [], nodes = TREE.nodes;
  while (nodes[i].f !== undefined) {
    var node = nodes[i];
    var name = TREE.features[node.f];
    var v = row[name];
    var left = v <= node.t;
    path.push({
      label: LABELS[name] || name,
      value: BOOL[name] ? (v ? 'yes' : 'no') : fmtNum(v),
      threshold: fmtNum(node.t),
      dir: left ? 'left' : 'right',
      shown: BOOL[name] ? (v ? 'yes' : 'no') : fmtNum(v)
    });
    i = left ? node.l : node.r;
  }
  return { p: nodes[i].p, n: nodes[i].n, path: path };
}

function readInputs() {
  var row = {}, k;
  for (k in TREE.defaults) { if (TREE.defaults.hasOwnProperty(k)) row[k] = TREE.defaults[k]; }
  var ysp = Number(document.getElementById('in-ysp').value);
  var yac = Number(document.getElementById('in-yac').value);
  var off = Number(document.getElementById('in-offered').value);
  var tak = Number(document.getElementById('in-taken').value);
  var edu = Number(document.getElementById('in-education').value);
  var ot  = document.getElementById('in-overtime').value === 'yes' ? 1 : 0;
  row['YearsSinceLastPromotion'] = ysp;
  row['YearsAtCompany'] = yac;
  row['TrainingOpportunitiesWithinYear'] = off;
  row['TrainingOpportunitiesTaken'] = tak;
  row['TrainingGap'] = off - tak;
  row['Education'] = edu;
  row['OverTime_Yes'] = ot;
  return row;
}

function render() {
  var row = readInputs();
  var out = walk(row);
  document.getElementById('gap-readout').textContent = fmtNum(row['TrainingGap']);
  document.getElementById('out-prob').textContent = fmtProb(out.p);
  document.getElementById('out-line').textContent =
    out.p > 0.5 ? 'Predicted to leave' : 'Predicted to stay';
  var list = document.getElementById('out-path');
  list.innerHTML = '';
  out.path.forEach(function (step) {
    var li = document.createElement('li');
    li.innerHTML = step.label + ' = ' + step.value + ', ' +
      (step.dir === 'left' ? 'at or below ' : 'above ') + step.threshold +
      ', go ' + step.dir;
    list.appendChild(li);
  });
  var leaf = document.createElement('li');
  leaf.className = 'leaf';
  leaf.textContent = 'Leaf: ' + out.n + ' training rows land here, and the tree gives this leaf a ' +
    fmtProb(out.p) + ' chance of leaving.';
  list.appendChild(leaf);
}

function resetRow() {
  document.getElementById('in-ysp').value = 1;
  document.getElementById('in-yac').value = 2;
  document.getElementById('in-offered').value = 2;
  document.getElementById('in-taken').value = 1;
  document.getElementById('in-overtime').value = 'no';
  document.getElementById('in-education').value = 3;
  render();
}

(function () {
  var form = document.getElementById('score-form');
  if (!form) return;
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  document.getElementById('reset-row').addEventListener('click', resetRow);
  render();
})();
