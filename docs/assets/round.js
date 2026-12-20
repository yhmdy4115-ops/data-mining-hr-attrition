/* The round. Plain DOM, no libraries. Two languages, one page: every string
   on screen comes from the dictionary below, so the toggle flips all of it.
   The numbers come from play-data.js, exported from the notebook's pipeline. */
(function () {
  var D = window.PLAY || PLAY;
  var TRI = D.triage;
  var N = TRI.length;
  var P = D.threshold.p;
  var Y = D.threshold.y;

  /* ---------- strings ---------- */

  var I18N = {
    en: {
      brandKicker: 'Data Mining course project',
      brandTitle: 'The round',
      langBtn: 'العربية',
      langAria: 'Switch to Arabic',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeAria: 'Switch between light and dark',

      briefKicker: 'Twelve employees, twelve calls',
      briefTitle: 'You are the HR manager',
      briefLede: 'A company\u2019s HR record holds 1,271 employees. Twelve of them are about to come to your desk, one at a time, each with the same six facts the record keeps on them. You make one decision per person: will they still be here next year, or will they leave? You call it before you see what happened, and then you find out.',
      step1Title: 'Read the record',
      step1Body: 'Six lines per person: age, role and pay, years at the company, years since the last promotion, overtime, the profit share, the trainings taken, the distance from home.',
      step2Title: 'Call it',
      step2Body: 'Leaves or stays. No hints and no score while you decide. Both buttons are the same size, because the record does not favour either answer.',
      step3Title: 'See why',
      step3Body: 'After each call the answer opens in two halves: what the model read in this person, and what the record says about the people who share those facts.',
      voiceTreeTitle: 'The tree',
      voiceTreeBody: 'A decision tree trained on 953 of the 1,271 employees. It asks a chain of yes/no questions about the same facts on the card and lands in a group of similar people. The share of leavers in that group is its answer.',
      voiceRecordTitle: 'The record',
      voiceRecordBody: 'The 1,271 rows themselves. For any fact on the card, the record says how many people shared it and how many of them left. That is the check on the model, and on your own call.',
      startNote: 'Twelve calls, about four minutes. You can leave and come back to the same place.',
      closingTitle: 'What you just did',
      closing1: 'You called twelve employees the tree was never trained on, and you saw each answer only after you had committed to your own.',
      closing2a: 'On these twelve you got',
      closing2b: 'right, and the tree got',
      closing2c: '.',
      closing3: 'Twelve people is a small sample. On all 318 in the test set the tree calls 84.0% correctly and catches 51 of the 59 leavers at the 0.5 cut.',
      meansTitle: 'What it means',
      meansBody: 'A model is not right or wrong in the abstract. It turns a probability into a yes at some cut, and moving that cut trades one mistake for the other: lower it and you catch more leavers while flagging more people who would have stayed. The next screen is that dial, on the tree\u2019s own scores.',
      fact1: 'employees in the record',
      fact2: 'left after integration and cleaning, with 37 features each',
      fact3: 'of them left: 18.6% of the record',
      fact4: 'employees in this round, drawn from the test set',
      trailSummary: 'How the file got to those 1,271 rows',
      trail1: '<b>Selection and integration.</b> The raw file is 6,843 performance reviews covering 1,280 of the 1,470 employees, not one row per person. Reviews with a usable date leave 6,575 of the 6,709 in the cleaned review file. The eight score columns are averaged per person and the employee table is joined on the employee ID: 1,276 employees match. Dropping rows with missing values leaves 1,271.',
      trail2: '<b>Cleaning.</b> 134 exact duplicate rows. 14 spellings for a handful of departments. 921 empty cells. 186 employees carry two different attrition labels inside their own reviews. 1,125 reviews are dated before the hire date. The label comes from the employee table, tenure from the recorded years at the company, and gender, ethnicity, state and education field are dropped because a manager cannot act on them.',
      trail3: '<b>Transformation.</b> Each text column becomes one 0/1 column per category, with one category left out of each group. One feature is built: the training gap, how many of the offered trainings the employee did not take. That gives 37 features.',
      trail4: '<b>Data mining.</b> k-nearest neighbours with k=5, Gaussian naive Bayes, and a decision tree of depth 4 with balanced class weights. Then k-means with k=3, association rules, and a linear regression that predicts salary.',
      trail5: '<b>Evaluation.</b> A 75/25 split, with the leaver share kept the same in both halves. The test set holds 318 employees, 59 of whom left. A model that always answers "stayed" is right 81.4% of the time.',
      startBtn: 'Start the round',

      callTitle: 'Call it: will they leave?',
      empOf: function (i, n) { return 'Employee ' + i + ' of ' + n; },
      ask: 'Will this person still be here next year?',
      leaveBtn: 'Will leave',
      stayBtn: 'Will stay',
      next: 'Next employee',
      nextLast: 'See the round',

      tagPromo: 'promotion',
      tagTenure: 'tenure',
      tagOvertime: 'overtime',
      tagStock: 'stock options',
      tagTraining: 'trainings',
      tagDistance: 'distance',

      promoNone: 'Promoted this year',
      promoYears: function (n) { return n === 1 ? 'No promotion in 1 year' : 'No promotion in ' + n + ' years'; },
      tenureFirst: 'In their first year at the company',
      tenureOne: 'One year at the company',
      tenureYears: function (n) { return n + ' years at the company'; },
      otYes: 'Works overtime',
      otNo: 'No overtime',
      stockNone: 'No share of the company\u2019s profit',
      stockHas: function (n) { return 'Has a share of the company\u2019s profit, level ' + n; },
      training: function (t, o) { return 'Took ' + t + ' of the ' + o + ' trainings offered'; },
      distance: function (d) { return d + ' km from work every day'; },

      matrixTitle: 'Your calls',
      saidStays: 'said stays',
      saidLeaves: 'said leaves',
      rhStayed: 'stayed',
      rhLeft: 'left',
      cellTn: 'stayed, you said stays',
      cellFp: 'stayed, you said leaves',
      cellFn: 'left, you said stays',
      cellTp: 'left, you said leaves',
      lastCall: function (said, truth) { return 'Your last call: you said ' + said + ', and they ' + truth + '.'; },
      of: ' of ',

      truthLeft: 'Left.',
      truthStayed: 'Stayed.',
      saidLeavesW: 'leaves',
      saidStaysW: 'stays',
      right: 'Right.',
      wrong: 'Wrong.',
      called: 'You called',
      treeSaid: function (call, p) { return 'The tree called <b>' + call + '</b>, probability ' + p + '. '; },
      treeLeaves: 'leaves',
      treeStays: 'stays',
      rootAsk: function (v) { return 'Its first question: years since last promotion above 1.5? This person is at ' + v + '.'; },
      leafNote: function (n, p) { return 'It landed where ' + n + ' training rows sit, ' + p + ' of which left.'; },
      halfTree: 'What the tree saw',
      halfRec: 'What the record says',
      treeAsked: function (list) { return 'Then it asked about ' + list + '.'; },
      kShort: { promo: 'years since the last promotion', tenure: 'years at the company', overtime: 'overtime', stock: 'the profit share', training: 'the trainings taken', dist: 'distance from work' },
      recBacks: 'The record backs that up.',
      recAgainst: function (said) { return 'You said ' + said + ', and the record pointed the other way.'; },
      evFact: function (phrase, pct, n, base) { return '<b>' + phrase + '</b>: ' + pct + ' of the ' + n + ' people like that left, against ' + base + ' overall.'; },
      evAnd: 'And',
      treeMissed: 'The tree missed this one too.',

      resultKicker: 'End of the round',
      resultTitle: 'Your twelve calls',
      resultLede: 'Six of the twelve left. A visitor who calls everyone "stays" scores 6 of 12 and finds nobody who left.',
      scoreTitle: 'What you got right',
      scoreOf: 'of 12 called correctly',
      caught: function (tp, left, fp, stayed) {
        return 'You caught ' + tp + ' of the ' + left + ' who left and flagged ' + fp + ' of the ' + stayed + ' who stayed.';
      },
      neverFlagged: 'You never flagged anyone, so you found nobody who left.',
      noFalse: 'No false alarms at all.',
      modelsTitle: 'The same twelve, through the models',
      modelsLede: 'The tree, k-nearest neighbours and Gaussian naive Bayes, each fitted on the 75% training half and asked about these twelve.',
      mTreeNote: 'the model the notebook reads in detail',
      mKnnNote: 'the five most similar employees vote',
      mGnbNote: 'a probability per column, multiplied out',
      modelsNote: 'Twelve people is a small sample. On the whole test set the tree calls 84.0% correctly and catches 51 of the 59 leavers; the round is there to make that trade-off visible, not to settle it.',
      toLab: 'Now move the threshold',

      labKicker: 'All 318 employees in the test set',
      labTitle: 'The threshold',
      labLede: 'The tree gives every employee in the test set a probability of leaving. The cut decides who is flagged. Move it and watch the two errors trade places: flag more people and you catch more leavers, and you also flag more of the people who were going to stay.',
      sliderLabel: 'Flag anyone above',
      tick0: '0.00 flag everybody',
      tick1: '0.50 the notebook\u2019s cut',
      tick2: '1.00 flag nobody',
      matrixTitleLab: 'The tree\u2019s calls',
      mTn: 'right',
      mFp: 'false alarm',
      mFn: 'missed',
      mTp: 'caught',
      caughtLabel: 'leavers caught',
      flaggedLabel: 'stayers flagged',
      mAlwaysNote: 'accuracy, and no leaver found',
      mKnnCard: 'precision / recall, 40 of 59 caught',
      mGnbCard: 'precision / recall, 41 of 59 caught',
      mTreeCard: 'precision / recall, 51 of 59 caught',
      labNobody: 'Nobody is flagged. No false alarms, and no leaver found: the model is right 81.4% of the time and useless at the job it was built for.',
      labAll: 'Everyone is flagged. All 59 leavers are caught, and so are 259 people who were going to stay: a list that is the whole payroll.',
      labCut: 'This is the notebook\u2019s cut. 51 of the 59 leavers are caught and 43 of the 259 who stayed are flagged: the tree\u2019s 84.0% accuracy, 0.54 precision, 0.86 recall.',
      labMid: function (tp, fp) { return 'Catching ' + tp + ' of the 59 leavers costs ' + fp + ' false alarms among the 259 who stayed.'; },
      flagged: ' flagged',
      toDebrief: 'What the round says',

      debKicker: 'Back at the desk',
      debTitle: 'What the record says, and what to do',
      debLede: 'The numbers point one way: the first year is where the company loses people.',
      stat1: 'of the 372 employees working overtime left, against 12.2% of the 899 who do not. A chi-square test gives 81.78 on one degree of freedom, p about 1.5 \u00d7 10\u207b\u00b9\u2079.',
      stat2: 'of the 555 with no stock options left, against 11.0% of the 508 at the first level.',
      stat3: 'of the 175 in their first year left, against 4.3% of the 486 past seven years.',
      ruleTitle: 'The strongest rule the data gives',
      ruleLede: 'Association rules over five conditions, keeping only rules that hold for at least 5% of the file, the same cut the notebook uses.',
      ruleName: 'First year and no stock options \u2192 left',
      ruleBody: '79.4% of the 102 employees who match those two conditions left. That is 81 of the 1,271, 6.4% of the file, and a lift of 4.26 over the base rate. No other rule that clears the 5% cut comes close.',
      ruleNote: 'The rule names a group, not a cause. It says where to look first.',
      clusterTitle: 'Three groups the file falls into',
      clusterLede: 'k-means on the five numeric columns, k=3, silhouette 0.339.',
      c1name: 'Cluster 1, youngest, 662 employees',
      c1note: 'average age 24.2, 3.3 years at the company',
      c2name: 'Cluster 0, higher paid, 169 employees',
      c2note: 'average age 37.8, average salary $322,226',
      c3name: 'Cluster 2, long-tenured, 440 employees',
      c3note: 'average age 34.8, 8.4 years at the company',
      actionsTitle: 'Four things to do',
      a1: '<b>Put the effort into the first year.</b> 69.1% of first-year employees left, against 4.3% of those past seven years.',
      a2: '<b>Treat overtime as a warning sign, not a habit.</b> 34.1% against 12.2%, and the chi-square test says the gap is real.',
      a3: '<b>Give stock options where the budget allows.</b> 27.7% of employees with none left, against 11.0% at the first level.',
      a4: '<b>Work the tree\u2019s list, not the whole workforce.</b> At the notebook\u2019s cut it catches 51 of the 59 leavers and flags 43 of the 259 who stayed: a short list HR can actually work through.',
      limitsTitle: 'What this cannot tell you',
      l1: 'These are associations in one company\u2019s records, not causes. Nothing here shows that the promotion gap makes people leave.',
      l2: '1,271 of the 1,470 employees are in the model. The rest have no usable review record, and nothing here describes them.',
      l3: 'The test set holds 59 leavers, and one depth-4 tree moves from 0.931 to 0.0 on a single input. The scores order people usefully; they are not calibrated probabilities.',
      l4: 'Salary is skewed and one cluster is a small group of 169 very high earners, so averages across clusters say little about a typical employee.',
      footNote: 'Data Mining course project, December 2026. Every number here comes from HR_attrition_final.ipynb run on the three CSV files in the repository.',
      footCase: 'The written case'
    },

    ar: {
      brandKicker: 'مشروع مادة Data Mining',
      brandTitle: 'الجولة',
      langBtn: 'English',
      langAria: 'Switch to English',
      themeLight: 'فاتح',
      themeDark: 'غامق',
      themeAria: 'بدّل بين الفاتح والغامق',

      briefKicker: '12 موظف، 12 قرار',
      briefTitle: 'انت مدير الـ HR',
      briefLede: 'داتا شركة فيها 1,271 موظف. 12 منهم هيقعدوا قصادك واحد ورا التاني، وكل واحد معاه نفس الـ 6 حقائق اللي الداتا محتفظة بيها عنه. قرارك لكل واحد: هيفضل في الشركة السنة الجاية ولا هيسيب؟ بتقرر قبل ما تشوف اللي حصل، وبعدها تعرف.',
      step1Title: 'اقرأ الداتا',
      step1Body: '6 سطور لكل واحد: السن، الوظيفة والمرتب، سنين في الشركة، سنين من آخر ترقية، الأوفر تايم، حصة الأرباح، التدريبات اللي خدها، والبعد عن الشغل.',
      step2Title: 'قرر',
      step2Body: 'هيسيب ولا هيفضل. مفيش تلميحات ولا نتيجة وانت بتقرر. الزرارين بنفس الحجم، لأن الداتا مش بترجّح إجابة على التانية.',
      step3Title: 'اعرف ليه',
      step3Body: 'بعد كل قرار الإجابة بتفتح على جزئين: الـ model شاف إيه في الشخص ده، والداتا بتقول إيه عن الناس اللي عندها نفس الحقائق.',
      voiceTreeTitle: 'الـ tree',
      voiceTreeBody: 'decision tree اتدرب على 953 من الـ 1,271 موظف. بيسأل سلسلة أسئلة بـ yes/no على نفس الحقائق اللي على الكارت وبيوصل لمجموعة ناس شبه بعض. نسبة اللي سابوا في المجموعة دي هي إجابته.',
      voiceRecordTitle: 'الداتا',
      voiceRecordBody: 'الـ 1,271 صف نفسهم. لأي حقيقة على الكارت، الداتا بتقول كام واحد كان عنده الحقيقة دي وكام واحد فيهم ساب. دي المراجعة على الـ model وعلى قرارك انت كمان.',
      startNote: '12 قرار، حوالي 4 دقايق. تقدر تخرج وترجع تكمل من نفس المكان.',
      closingTitle: 'اللي عملته دلوقتي',
      closing1: 'قررت في 12 موظف الـ tree ما اتدربش عليهم، وكل إجابة شفتها بعد ما تكون قررت انت.',
      closing2a: 'في الـ 12 دول جبت',
      closing2b: 'صح، والـ tree جاب',
      closing2c: '.',
      closing3: '12 واحد عينة صغيرة. على الـ 318 كلهم في الـ test set الـ tree بيجيب 84.0% صح وبيمسك 51 من الـ 59 اللي سابوا عند حد 0.5.',
      meansTitle: 'ده معناه إيه',
      meansBody: 'الـ model مش صح أو غلط في الفراغ. هو بيحوّل احتمال لإجابة عند حد معين، ولما تحرّك الحد ده بتستبدل غلطة بغلطة: لو نزّلته هتمسك ناس أكتر هتسيب وبتعلّم على ناس كانوا هيفضلوا. الشاشة الجاية هي العجلة دي، على درجات الـ tree نفسها.',
      fact1: 'موظف في السجل',
      fact2: 'فضلوا بعد الدمج والتنضيف، وكل واحد فيهم 37 feature',
      fact3: 'منهم سابوا: 18.6% من السجل',
      fact4: 'موظف في الجولة دي، من الـ test set',
      trailSummary: 'السجل وصل لـ 1,271 صف إزاي',
      trail1: '<b>الاختيار والدمج.</b> الملف الخام فيه 6,843 review لـ 1,280 من الـ 1,470 موظف، مش صف لكل واحد. الـ reviews اللي ليها تاريخ ينفع فضلت 6,575 من 6,709. الأعمدة التمانية بتاعة الـ scores اتجمعت لكل واحد واتقسمت على عددهم، وبعدين اتربطت بجدول الموظفين على الـ EmployeeID: 1,276 موظف طابقوا. وبعد ما شيلنا الصفوف الناقصة فضل 1,271.',
      trail2: '<b>التنضيف.</b> 134 صف مكرر بالظبط. 14 طريقة كتابة لقليل من الإدارات. 921 خلية فاضية. 186 موظف عندهم label متضارب جوه الـ reviews بتاعتهم. 1,125 review تاريخها قبل تاريخ التعيين. الـ label اتاخد من جدول الموظفين، والـ tenure من عدد السنين المكتوب، والـ Gender والـ Ethnicity والـ State والـ EducationField اتشالوا لأن المدير مش هيقدر يعمل بيهم حاجة.',
      trail3: '<b>التحويل.</b> كل عمود نصي بقى عمود 0/1 لكل category، وواحد منها بنسيبه بره لأن الباقي بيقول عليه. وفي feature واحد اتبنى: الـ training gap، يعني كام training من اللي اتعرض عليه ما خدوش. كده بقى عندنا 37 feature.',
      trail4: '<b>التعدين.</b> KNN بـ k=5، وGaussian Naive Bayes، وdecision tree بعمق 4 وclass weights متوازنة. وبعدين k-means بـ k=3، وassociation rules، وlinear regression بيتوقع الـ salary.',
      trail5: '<b>التقييم.</b> تقسيم 75/25، ونسبة اللي سابوا زي ما هي في النصين. الـ test set فيه 318 موظف، 59 منهم سابوا. أي موديل بيقول stayed على طول بيبقى صح 81.4% من المرات.',
      startBtn: 'ابدأ الجولة',

      callTitle: 'قرر: هيسيب ولا هيفضل؟',
      empOf: function (i, n) { return 'الموظف ' + i + ' من ' + n; },
      ask: 'الشخص ده هيفضل في الشركة السنة الجاية؟',
      leaveBtn: 'هيسيب',
      stayBtn: 'هيفضل',
      next: 'اللي بعده',
      nextLast: 'شوف الجولة',

      tagPromo: 'promotion',
      tagTenure: 'tenure',
      tagOvertime: 'overtime',
      tagStock: 'stock options',
      tagTraining: 'trainings',
      tagDistance: 'distance',

      promoNone: 'اترقى السنة دي',
      promoYears: function (n) { return 'مبقالوش ترقية بقاله ' + n + ' سنين'; },
      tenureFirst: 'أول سنة ليه في الشركة',
      tenureOne: 'بقاله سنة في الشركة',
      tenureYears: function (n) { return 'بقاله ' + n + ' سنين في الشركة'; },
      otYes: 'بيشتغل أوفر تايم',
      otNo: 'مش بيشتغل أوفر تايم',
      stockNone: 'معندوش حصة في أرباح الشركة',
      stockHas: function (n) { return 'عنده حصة في أرباح الشركة، level ' + n; },
      training: function (t, o) { return 'خد ' + t + ' من ' + o + ' تدريبات اتعرضوا عليه'; },
      distance: function (d) { return 'بيفصل ' + d + ' كيلو عن الشغل كل يوم'; },

      matrixTitle: 'قراراتك',
      saidStays: 'قلت هيفضل',
      saidLeaves: 'قلت هيسيب',
      rhStayed: 'فضل في الشركة',
      rhLeft: 'ساب الشركة',
      cellTn: 'فضل وانت قلت هيفضل',
      cellFp: 'فضل وانت قلت هيسيب',
      cellFn: 'ساب وانت قلت هيفضل',
      cellTp: 'ساب وانت قلت هيسيب',
      lastCall: function (said, truth) { return 'آخر قرار: قلت ' + said + '، وهو ' + truth; },
      of: ' من ',

      truthLeft: 'ساب.',
      truthStayed: 'فضل.',
      saidLeavesW: 'هيسيب',
      saidStaysW: 'هيفضل',
      right: 'صح.',
      wrong: 'غلط.',
      called: 'انت قلت',
      treeSaid: function (call, p) { return 'الـ tree قال <b>' + call + '</b>، باحتمال ' + p + '. '; },
      treeLeaves: 'هيسيب',
      treeStays: 'هيفضل',
      rootAsk: function (v) { return 'أول سؤال في الـ tree: سنين من آخر ترقية أكتر من 1.5؟ الشخص ده عنده ' + v + '.'; },
      leafNote: function (n, p) { return 'ووصل لـ leaf فيها ' + n + ' صف، ' + p + ' منهم سابوا.'; },
      halfTree: 'الـ tree شاف إيه',
      halfRec: 'والداتا بتقول إيه',
      treeAsked: function (list) { return 'وبعدها سأل عن ' + list + '.'; },
      kShort: { promo: 'سنين من آخر ترقية', tenure: 'سنين في الشركة', overtime: 'الأوفر تايم', stock: 'حصة الأرباح', training: 'التدريبات اللي خدها', dist: 'البعد عن الشغل' },
      recBacks: 'والداتا بتأكد كده.',
      recAgainst: function (said) { return 'انت قلت ' + said + '، بس الداتا كانت بتقول العكس.'; },
      evFact: function (phrase, pct, n, base) { return '<b>' + phrase + '</b>: ' + pct + ' من ' + n + ' واحد كده سابوا، مقابل ' + base + ' في الشركة كلها.'; },
      evAnd: 'وكمان',
      treeMissed: 'والـ tree كمان غلط في الحالة دي.',

      resultKicker: 'آخر الجولة',
      resultTitle: 'الـ 12 قرار بتوعك',
      resultLede: '6 من الـ 12 سابوا. اللي يقول «هيفضل» على الكل بيجيب 6 من 12 وما بيلاقيش ولا واحد ساب.',
      scoreTitle: 'جبت صح كام',
      scoreOf: 'من الـ 12',
      caught: function (tp, left, fp, stayed) {
        return 'صطادت ' + tp + ' من الـ ' + left + ' اللي سابوا، وفلاجت ' + fp + ' من الـ ' + stayed + ' اللي فضلوا.';
      },
      neverFlagged: 'ما فلاجتش حد خالص، يعني ما لقيتش ولا واحد ساب.',
      noFalse: 'ومفيش false alarm خالص.',
      modelsTitle: 'نفس الـ 12 على الموديلات',
      modelsLede: 'الـ tree والـ KNN والـ Gaussian Naive Bayes، كل واحد اتدرب على 75% من الداتا واتسأل عن الـ 12 دول.',
      mTreeNote: 'الموديل اللي الـ notebook بيقراه بالتفصيل',
      mKnnNote: 'أقرب خمسة موظفين بيعملوا vote',
      mGnbNote: 'احتمال لكل عمود، ومضروبين في بعض',
      modelsNote: '12 واحد عينة صغيرة. على الـ test set كله الـ tree بيجيب 84.0% وبيصطاد 51 من الـ 59 اللي سابوا؛ الجولة موجودة عشان تشوف المقايضة دي، مش عشان تحكم عليها.',
      toLab: 'يلا نحرّك الـ threshold',

      labKicker: 'كل الـ 318 موظف في الـ test set',
      labTitle: 'الـ threshold',
      labLede: 'الـ tree بيدي كل موظف في الـ test set احتمال إنه يسيب. القطع هو اللي بيحدد مين يتعمله flag. حرّكه وشوف الغلطتين بيتبادلوا مكانهم: تفلاج ناس أكتر، تصطاد اللي بيسيبوا أكتر، وتفلاج كمان ناس كانوا هيفضلوا.',
      sliderLabel: 'flag لأي حد فوق',
      tick0: '0.00 فلاج للكل',
      tick1: '0.50 قطع الـ notebook',
      tick2: '1.00 مفيش حد',
      matrixTitleLab: 'قرارات الـ tree',
      mTn: 'صح',
      mFp: 'إنذار كاذب',
      mFn: 'فاتني',
      mTp: 'لقطته',
      caughtLabel: 'اللي سابوا واتلقطوا',
      flaggedLabel: 'اللي فضلوا واتفلجوا',
      mAlwaysNote: 'accuracy، ومفيش ولا واحد ساب اتلقط',
      mKnnCard: 'precision / recall، 40 من 59 اتلقطوا',
      mGnbCard: 'precision / recall، 41 من 59 اتلقطوا',
      mTreeCard: 'precision / recall، 51 من 59 اتلقطوا',
      labNobody: 'مفيش حد متفلاج. مفيش false alarm، ومفيش ولا واحد ساب اتلقط: الموديل صح 81.4% من المرات وبلا فايدة في الشغلانة اللي اتعمل عشانها.',
      labAll: 'كل الناس متفلاجة. الـ 59 اللي سابوا اتلقطوا كلهم، ومعهُم 259 واحد كانوا هيفضلوا: قايمة هي المرتب كله.',
      labCut: 'ده قطع الـ notebook. 51 من الـ 59 اللي سابوا اتلقطوا، و43 من الـ 259 اللي فضلوا اتعملهم flag: الـ tree بيجيب 84.0% accuracy، وprecision 0.54، وrecall 0.86.',
      labMid: function (tp, fp) { return 'لو صطادت ' + tp + ' من الـ 59 اللي سابوا، هتدفع ' + fp + ' false alarm من الـ 259 اللي فضلوا.'; },
      flagged: ' متفلاج',
      toDebrief: 'السجل بيقول إيه',

      debKicker: 'رجعت للمكتب',
      debTitle: 'السجل بيقول إيه، وتعمل إيه',
      debLede: 'الأرقام بتقول حاجة واحدة واضحة: أول سنة في الشركة هي اللي بتخسر الناس.',
      stat1: 'من الـ 372 اللي شغالين overtime سابوا، مقابل 12.2% من الـ 899 اللي مش شغالين. اختبار chi-square بيدي 81.78 على درجة حرية واحدة، وp حوالي 1.5 × 10⁻¹⁹.',
      stat2: 'من الـ 555 اللي مفيش عندهم stock options سابوا، مقابل 11.0% من الـ 508 اللي عندهم أول level.',
      stat3: 'من الـ 175 اللي في أول سنة سابوا، مقابل 4.3% من الـ 486 اللي عدّوا سبع سنين.',
      ruleTitle: 'أقوى rule في الداتا',
      ruleLede: 'Association rules على خمس شروط، وبنحتفظ بالـ rules اللي بتنطبق على 5% من الملف على الأقل، نفس القطع اللي الـ notebook بيستخدمه.',
      ruleName: 'أول سنة ومفيش stock options ← ساب',
      ruleBody: '79.4% من الـ 102 موظف اللي طابقوا الشرطين سابوا. يعني 81 من الـ 1,271، و6.4% من الملف، وlift 4.26 فوق المعدل الأساسي. مفيش rule تانية عدّت قطع الـ 5% قرّبت من كده.',
      ruleNote: 'الـ rule بتقول مجموعة، مش سبب. بتقول تبص فين الأول.',
      clusterTitle: 'الملف بيتقسم لـ 3 مجموعات',
      clusterLede: 'k-means على الخمس أعمدة الرقمية، k=3، silhouette 0.339.',
      c1name: 'Cluster 1، أصغرهم سنا، 662 موظف',
      c1note: 'متوسط السن 24.2، و3.3 سنة في الشركة',
      c2name: 'Cluster 0، أعلى مرتب، 169 موظف',
      c2note: 'متوسط السن 37.8، ومتوسط المرتب $322,226',
      c3name: 'Cluster 2، أقدمهم، 440 موظف',
      c3note: 'متوسط السن 34.8، و8.4 سنة في الشركة',
      actionsTitle: 'أربع حاجات تتعمل',
      a1: '<b>التركيز على أول سنة.</b> 69.1% من اللي في أول سنة سابوا، مقابل 4.3% من اللي عدّوا سبع سنين.',
      a2: '<b>خد الـ overtime كإنذار، مش كعادة.</b> 34.1% مقابل 12.2%، واختبار chi-square بيقول إن الفرق حقيقي.',
      a3: '<b>ادي stock options لو الميزانية تسمح.</b> 27.7% من اللي مفيش عندهم سابوا، مقابل 11.0% عند أول level.',
      a4: '<b>اشتغل على قايمة الـ tree، مش على كل الموظفين.</b> على قطع الـ notebook بيصطاد 51 من الـ 59 اللي سابوا، وبيفلاج 43 من الـ 259 اللي فضلوا: قايمة قصيرة الـ HR يقدر يشتغل عليها.',
      limitsTitle: 'الحاجات اللي الكلام ده مش بيقولها',
      l1: 'دي ارتباطات في سجل شركة واحدة، مش أسباب. مفيش حاجة هنا بتقول إن فجوة الترقية هي اللي بتخلي الناس تسيب.',
      l2: '1,271 من الـ 1,470 موظف في الموديل. الباقي مفيش عندهم review ينفع، ومفيش حاجة هنا بتوصفهم.',
      l3: 'الـ test set فيه 59 واحد ساب، وtree بعمق 4 بيتحرك من 0.931 لـ 0.0 بمتغير واحد. الدرجات بترتب الناس بشكل مفيد، بس هي مش احتمالات معايرة.',
      l4: 'المرتب مش متماثل، ومجموعة منهم 169 بأعلى المرتبات، فالمتوسطات على المجموعات مش بتقول حاجة عن موظف عادي.',
      footNote: 'مشروع مادة Data Mining، ديسمبر 2026. كل رقم هنا جاي من HR_attrition_final.ipynb وهو شغال على الملفات التلاتة اللي في الـ repository.',
      footCase: 'الملف الكامل'
    }
  };

  var lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  function t(k) { return I18N[lang][k]; }
  function tf(k) {
    var f = I18N[lang][k];
    var args = Array.prototype.slice.call(arguments, 1);
    return (typeof f === 'function') ? f.apply(null, args) : f;
  }

  /* ---------- state ---------- */

  var calls = [];
  var at = 0;
  var open = false;
  var lastCell = null;

  function id(x) { return document.getElementById(x); }
  function pct(x) { return (100 * x).toFixed(1) + '%'; }
  function ratio(a, b) { return b ? (a / b).toFixed(2) : '\u2014'; }
  function money(n) { return '$' + n.toLocaleString('en-US'); }

  var PHASES = ['p-brief', 'p-call', 'p-result', 'p-lab', 'p-debrief'];
  function phase(show) {
    PHASES.forEach(function (p) { id(p).classList.toggle('hidden', p !== show); });
    window.scrollTo(0, 0);
  }
  function currentPhase() {
    for (var i = 0; i < PHASES.length; i++) {
      if (!id(PHASES[i]).classList.contains('hidden')) return PHASES[i];
    }
    return 'p-brief';
  }

  /* ---------- static text ---------- */

  function applyStatic() {
    var i, nodes;
    nodes = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
    nodes = document.querySelectorAll('[data-i18n-html]');
    for (i = 0; i < nodes.length; i++) nodes[i].innerHTML = t(nodes[i].getAttribute('data-i18n-html'));
    id('lang-text').textContent = t('langBtn');
    id('lang-toggle').setAttribute('aria-label', t('langAria'));
    id('theme-text').textContent = document.documentElement.getAttribute('data-theme') === 'light' ? t('themeDark') : t('themeLight');
    id('theme-toggle').setAttribute('aria-label', t('themeAria'));
  }

  /* ---------- the card ---------- */

  function row(sentence, tag) {
    var li = document.createElement('li');
    var s = document.createElement('span');
    s.className = 'sent';
    s.textContent = sentence;
    var g = document.createElement('span');
    g.className = 'tag';
    g.setAttribute('dir', 'ltr');
    g.textContent = tag;
    li.appendChild(s);
    li.appendChild(g);
    return li;
  }

  function drawCard() {
    var e = TRI[at];
    id('emp-name').textContent = e.name;
    id('emp-sub').innerHTML = e.role + ' \u00b7 ' + e.dept + ' \u00b7 <bdi dir="ltr">' + e.age + '</bdi> \u00b7 <bdi dir="ltr">' + money(e.salary) + '</bdi>';
    id('emp-step').textContent = (at + 1) + ' / ' + N;
    id('call-kicker').textContent = tf('empOf', at + 1, N);

    var list = id('emp-read');
    list.innerHTML = '';
    list.appendChild(row(e.promo === 0 ? t('promoNone') : tf('promoYears', e.promo), t('tagPromo')));
    list.appendChild(row(e.tenure === 0 ? t('tenureFirst') : (e.tenure === 1 ? t('tenureOne') : tf('tenureYears', e.tenure)), t('tagTenure')));
    list.appendChild(row(e.overtime === 'Yes' ? t('otYes') : t('otNo'), t('tagOvertime')));
    list.appendChild(row(e.stock === 0 ? t('stockNone') : tf('stockHas', e.stock), t('tagStock')));
    list.appendChild(row(tf('training', e.taken, e.offered), t('tagTraining')));
    list.appendChild(row(tf('distance', e.dist), t('tagDistance')));

    id('choices').classList.remove('hidden');
    id('verdict').classList.remove('show');
    id('card').classList.remove('answered');
    id('last-call').textContent = '';
    clearActive();
    var card = id('card');
    card.classList.remove('arrive');
    void card.offsetWidth;
    card.classList.add('arrive');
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
    roll(id(prefix + '-tn').querySelector('b'), c.tn);
    roll(id(prefix + '-fp').querySelector('b'), c.fp);
    roll(id(prefix + '-fn').querySelector('b'), c.fn);
    roll(id(prefix + '-tp').querySelector('b'), c.tp);
  }

  function clearActive() {
    ['tn', 'fp', 'fn', 'tp'].forEach(function (k) { id('c-' + k).classList.remove('active'); });
  }

  function markActive(which) {
    clearActive();
    id('c-' + which).classList.add('active');
  }


  function roll(el, to) {
    var from = parseInt(el.textContent, 10);
    if (isNaN(from)) { el.textContent = to; return; }
    if (from === to) { el.textContent = to; return; }
    var start = (window.performance && performance.now) ? performance.now() : Date.now();
    function step(now) {
      var t = Math.min(1, (now - start) / 240);
      el.textContent = Math.round(from + (to - from) * t);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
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
    id('calls-made').textContent = calls.length + t('of') + N;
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

  function pct(r) {
    var v = 100 * r;
    return (v >= 10 ? v.toFixed(0) : v.toFixed(1)) + '%';
  }

  /* the fact as the card said it, for a sentence */
  function factPhrase(e, k) {
    if (k === 'promo') return e.promo === 0 ? t('promoNone') : tf('promoYears', e.promo);
    if (k === 'tenure') return e.tenure === 0 ? t('tenureFirst') : (e.tenure === 1 ? t('tenureOne') : tf('tenureYears', e.tenure));
    if (k === 'overtime') return e.overtime === 'Yes' ? t('otYes') : t('otNo');
    if (k === 'stock') return e.stock === 0 ? t('stockNone') : tf('stockHas', e.stock);
    if (k === 'training') return tf('training', e.taken, e.offered);
    return tf('distance', e.dist);
  }

  /* the two facts in this person's record that lean hardest the way it went */
  function evPick(e) {
    var want = e.y === 1 ? -1 : 1;
    return e.ev.slice().sort(function (a, b) { return want * (a.r - b.r); }).slice(0, 2);
  }

  function paintVerdict() {
    var e = TRI[at];
    var pick = calls[at];
    var right = pick === e.y;
    var line = id('verdict-line');
    line.className = 'line ' + (right ? 'right' : 'wrong');
    var truth = e.y === 1 ? t('truthLeft') : t('truthStayed');
    var said = pick === 1 ? t('saidLeavesW') : t('saidStaysW');
    line.innerHTML = '<em>' + truth + '</em> ' + t('called') + ' \u00ab' + said + '\u00bb. ' + (right ? t('right') : t('wrong'));

    /* half one: what the model read in this person */
    var treeLeaves = e.p >= 0.5;
    var treeCall = treeLeaves ? t('treeLeaves') : t('treeStays');
    var asked = (e.path || []).filter(function (p) { return p.card && p.card !== 'promo'; })
      .slice(0, 2).map(function (p) { return t('kShort')[p.card]; });
    var saw = tf('treeSaid', treeCall, e.p.toFixed(2)) +
      (e.root ? tf('rootAsk', e.root.v) : '') +
      (asked.length ? ' ' + tf('treeAsked', asked.join(', ')) : '') +
      ' ' + tf('leafNote', e.leafN, pct(e.leafRate || 0));

    /* half two: what the record actually says about people like this */
    var base = pct(PLAY.base.rate);
    var evs = evPick(e);
    var rec = (right ? t('recBacks') : tf('recAgainst', said));
    for (var i = 0; i < evs.length; i++) {
      rec += ' ' + (i ? t('evAnd') + ' ' : '') + tf('evFact', factPhrase(e, evs[i].k), pct(evs[i].r), evs[i].n, base);
    }
    if (!right && treeLeaves !== (e.y === 1)) rec += ' ' + t('treeMissed');

    id('verdict-note').innerHTML =
      '<div class="half"><span class="half-label">' + t('halfTree') + '</span><p>' + saw + '</p></div>' +
      '<div class="half"><span class="half-label">' + t('halfRec') + '</span><p>' + rec + '</p></div>';
    id('verdict-leaf').textContent = '';
    id('next').textContent = (at === N - 1) ? t('nextLast') : t('next');
  }

  function call(pick) {
    if (open) return;
    open = true;
    var e = TRI[at];
    calls.push(pick);
    paintVerdict();

    id('choices').classList.add('hidden');
    id('verdict').classList.add('show');
    id('card').classList.add('answered');

    paintCalls();
    drawDots();
    var which = pick === 1 ? (e.y === 1 ? 'tp' : 'fp') : (e.y === 1 ? 'fn' : 'tn');
    pop('c', which);
    markActive(which);
    var board = document.querySelector('.side');
    if (board) { board.classList.remove('flash'); void board.offsetWidth; board.classList.add('flash'); }
    var saidWord = pick === 1 ? t('saidLeavesW') : t('saidStaysW');
    var truthWord = (e.y === 1 ? t('truthLeft') : t('truthStayed')).replace('.', '');
    if (lang === 'en') truthWord = truthWord.charAt(0).toLowerCase() + truthWord.slice(1);
    id('last-call').textContent = tf('lastCall', saidWord, truthWord);
  }

  function next() {
    if (at < N - 1) { at++; drawCard(); return; }
    finish();
  }

  /* ---------- end of round ---------- */

  function scoreOf(test) {
    var n = 0;
    TRI.forEach(function (e) { if (test(e)) n++; });
    return n;
  }

  function paintResult() {
    var c = counts();
    paintMatrix('r', c);
    roll(id('res-score'), c.tn + c.tp);
    var left = TRI.filter(function (e) { return e.y === 1; }).length;
    var stayed = N - left;
    var parts = [tf('caught', c.tp, left, c.fp, stayed)];
    if (c.tp + c.fp === 0) parts.push(t('neverFlagged'));
    if (c.fp === 0 && c.tp > 0) parts.push(t('noFalse'));
    id('res-line').textContent = parts.join(' ');

    id('m-tree').textContent = scoreOf(function (e) { return (e.p >= 0.5 ? 1 : 0) === e.y; }) + t('of') + N;
    id('m-knn').textContent = scoreOf(function (e) { return e.k === e.y; }) + t('of') + N;
    id('m-gnb').textContent = scoreOf(function (e) { return e.g === e.y; }) + t('of') + N;
  }

  function finish() {
    paintResult();
    var mine = 0, theirs = 0;
    for (var i = 0; i < N; i++) {
      if (calls[i] === TRI[i].y) mine++;
      if ((TRI[i].p >= 0.5 ? 1 : 0) === TRI[i].y) theirs++;
    }
    id('c-you').textContent = mine;
    id('c-tree').textContent = theirs;
    phase('p-result');
  }

  /* ---------- threshold ---------- */

  var MAXP = Math.max.apply(null, P);

  function threshold(t2) {
    var c = { tn: 0, fp: 0, fn: 0, tp: 0 };
    for (var i = 0; i < P.length; i++) {
      var said = P[i] >= t2 ? 1 : 0;
      if (said === 1 && Y[i] === 1) c.tp++;
      else if (said === 1) c.fp++;
      else if (Y[i] === 1) c.fn++;
      else c.tn++;
    }
    return c;
  }

  function drawLab() {
    var cut = parseFloat(id('thr').value);
    var c = threshold(cut);
    id('thr-out').textContent = cut.toFixed(2);
    paintMatrix('l', c);
    id('l-prec').textContent = ratio(c.tp, c.tp + c.fp);
    id('l-rec').textContent = ratio(c.tp, c.tp + c.fn);
    id('l-acc').textContent = pct((c.tp + c.tn) / P.length);
    id('l-caught').textContent = c.tp + ' / 59';
    id('l-flag').textContent = c.fp + ' / 259';
    id('l-count').textContent = (c.tp + c.fp) + t('of') + P.length + t('flagged');

    var note;
    if (cut > MAXP) note = t('labNobody');
    else if (cut <= 0.05) note = t('labAll');
    else if (cut >= 0.49 && cut <= 0.51) note = t('labCut');
    else note = tf('labMid', c.tp, c.fp);
    id('l-note').textContent = note;
  }

  /* ---------- language and theme ---------- */

  function repaint() {
    var p = currentPhase();
    if (p === 'p-call') {
      if (calls.length) { paintVerdict(); id('verdict').classList.add('show'); id('choices').classList.add('hidden'); }
      else if (at < N) { /* the card was drawn already; redraw its sentences */ }
      if (id('emp-name').textContent !== '\u2014') {
        var keepOpen = open, keepAt = at;
        open = false;
        var saved = calls.slice();
        drawCard();
        at = keepAt;
        calls = saved;
        if (saved.length) {
          open = true;
          id('choices').classList.add('hidden');
          id('verdict').classList.add('show');
          paintVerdict();
          id('last-call').textContent = tf('lastCall',
            saved[at] === 1 ? t('saidLeavesW') : t('saidStaysW'),
            TRI[at].y === 1 ? t('truthLeft').replace('.', '') : t('truthStayed').replace('.', ''));
        }
        open = keepOpen && saved.length > 0;
      }
      paintCalls();
      drawDots();
    } else if (p === 'p-result') {
      paintResult();
    } else if (p === 'p-lab') {
      drawLab();
    }
  }

  function setLang(l) {
    lang = (l === 'ar') ? 'ar' : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    try { localStorage.setItem('dm-lang', lang); } catch (e) {}
    applyStatic();
    repaint();
  }

  function setTheme(th) {
    document.documentElement.setAttribute('data-theme', th);
    try { localStorage.setItem('dm-theme', th); } catch (e) {}
    applyStatic();
  }

  /* ---------- wiring ---------- */

  id('start').addEventListener('click', function () {
    phase('p-call');
    at = 0;
    calls = [];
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

  id('lang-toggle').addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });
  id('theme-toggle').addEventListener('click', function () {
    setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
  });

  document.addEventListener('keydown', function (ev) {
    if (id('p-call').classList.contains('hidden')) return;
    var k = ev.key.toLowerCase();
    if (!open && (k === 'l' || k === 'arrowleft')) { call(1); ev.preventDefault(); }
    else if (!open && (k === 's' || k === 'arrowright')) { call(0); ev.preventDefault(); }
    else if (open && (k === 'enter' || k === ' ')) { next(); ev.preventDefault(); }
  });

  applyStatic();
  if (lang === 'ar') repaint();
})();
