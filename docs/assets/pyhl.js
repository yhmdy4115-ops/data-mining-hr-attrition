/* Colour for the Python on the notebook page.

   A small tokenizer, written here rather than pulled in: no library, no CDN,
   nothing to load. It walks the source once and wraps each piece in the same
   tok-* classes style.css already uses for the static code panels on the case
   study page, so both pages look the same. His own column names get a colour
   of their own, both as bare words and inside the quotes he writes them in. */

const KEYWORDS = new Set(
  ('False None True and as assert async await break class continue def del elif else except ' +
   'finally for from global if import in is lambda nonlocal not or pass raise return try ' +
   'while with yield').split(' ')
);

const BUILTINS = new Set(
  ('print len range dict list set tuple str int float bool sum min max abs round sorted ' +
   'enumerate zip isinstance type open map filter any all iter next repr format input ' +
   'super object Exception ValueError KeyError TypeError enumerate').split(' ')
);

/* Modules and the classes and functions he imports from them. */
const LIBRARY = new Set(
  ('pd np plt sns math os sys re json warnings datetime time random collections itertools ' +
   'functools pandas numpy matplotlib seaborn sklearn scipy statsmodels mlxtend ' +
   'KMeans DBSCAN AgglomerativeClustering PCA TSNE train_test_split cross_val_score ' +
   'cross_validate GridSearchCV RandomizedSearchCV DecisionTreeClassifier ' +
   'RandomForestClassifier GradientBoostingClassifier LogisticRegression GaussianNB ' +
   'KNeighborsClassifier SVC MLPClassifier StandardScaler MinMaxScaler RobustScaler ' +
   'LabelEncoder OneHotEncoder OrdinalEncoder ColumnTransformer Pipeline SimpleImputer ' +
   'accuracy_score precision_score recall_score f1_score confusion_matrix ' +
   'classification_report roc_auc_score roc_curve silhouette_score ' +
   'davies_bouldin_score calinski_harabasz_score mean_squared_error r2_score ' +
   'chi2_contingency ttest_ind f_oneway pearsonr spearmanr mutual_info_classif ' +
   'SelectKBest f_classif VarianceThreshold apriori fpgrowth association_rules ' +
   'TransactionEncoder plot_tree export_text display HTML Image Markdown').split(' ')
);

/* The columns of the three CSVs, as the notebook names them. */
const COLUMNS = new Set(
  ('PerformanceID EmployeeID FirstName LastName Gender Age MaritalStatus Department ' +
   'JobRole State Ethnicity Education EducationLabel EducationField Salary ' +
   'StockOptionLevel OverTime BusinessTravel DistanceFromHome DistanceFromHome_KM ' +
   'HireDate YearsAtCompany YearsInMostRecentRole YearsSinceLastPromotion ' +
   'YearsWithCurrManager ReviewDate TrainingOpportunitiesWithinYear ' +
   'TrainingOpportunitiesTaken SelfRating SelfRatingLabel ManagerRating ' +
   'ManagerRatingLabel EnvironmentSatisfaction EnvironmentSatisfactionLabel ' +
   'JobSatisfaction JobSatisfactionLabel RelationshipSatisfaction ' +
   'RelationshipSatisfactionLabel WorkLifeBalance WorkLifeBalanceLabel Attrition').split(' ')
);

const TOKEN = /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(#[^\n]*)|(\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|([A-Za-z_]\w*)/g;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function columnsIn(code) {
  const cols = new Set(COLUMNS);
  const quoted = code.matchAll(/['"]([A-Za-z_]\w*)['"]/g);
  for (const m of quoted) cols.add(m[1]);
  return cols;
}

function stringToken(body, cols) {
  const open = body.match(/^("""|'''|"|')/)[1];
  const inner = body.slice(open.length, body.length - open.length);
  const word = inner.trim();
  if (word && cols.has(word)) {
    const at = inner.indexOf(word);
    return '<span class="tok-string">' + esc(inner.slice(0, at)) +
      '<span class="tok-col">' + esc(word) + '</span>' +
      esc(inner.slice(at + word.length)) + '</span>';
  }
  return '<span class="tok-string">' + esc(body) + '</span>';
}

export function highlight(code) {
  const cols = columnsIn(code);
  let out = '';
  let at = 0;
  let m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(code)) !== null) {
    out += esc(code.slice(at, m.index));
    at = m.index + m[0].length;
    if (m[1]) {
      out += stringToken(m[1], cols);
    } else if (m[2]) {
      out += '<span class="tok-comment">' + esc(m[2]) + '</span>';
    } else if (m[3]) {
      out += '<span class="tok-number">' + esc(m[3]) + '</span>';
    } else {
      const word = m[4];
      const before = code.slice(0, m.index).replace(/\s+$/, '').slice(-1);
      const isCall = /^\s*\(/.test(code.slice(at));
      if (KEYWORDS.has(word)) out += '<span class="tok-kw">' + word + '</span>';
      else if (cols.has(word)) out += '<span class="tok-col">' + word + '</span>';
      else if (BUILTINS.has(word) || LIBRARY.has(word)) out += '<span class="tok-builtin">' + word + '</span>';
      else if (isCall) out += '<span class="tok-call">' + word + '</span>';
      else if (before === '.') out += '<span class="tok-attr">' + word + '</span>';
      else out += esc(word);
    }
  }
  out += esc(code.slice(at));
  return out + '\n';
}
