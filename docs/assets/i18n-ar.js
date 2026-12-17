/* Arabic strings and the swap between the two languages.
   The English stays in the HTML and is the source of truth; this file only
   maps it. Text nodes, table labels, alt text and aria labels are covered,
   and the Python inside the code panels is never touched. */
(function () {
  var AR = {
 "Repository": "المستودع",
 "The repository on GitHub": "المستودع على GitHub",
 "The notebook and the three files:": "الدفتر والملفات الثلاثة:",
 "open the repository on GitHub": "افتح المستودع على GitHub",
 ", or go straight to": "، أو اذهب مباشرةً إلى",
 "Remove this cell": "احذف هذه الخلية",
 "Waiting for the Python engine to finish starting…": "في انتظار انتهاء تشغيل محرّك بايثون…",
 "New Cell": "خلية جديدة",
 "Add a cell after this one": "أضف خلية بعد هذه",
 "Add a cell at the end": "أضف خلية في النهاية",
 "Language": "اللغة",
 "Theme": "المظهر",
 "Dark": "داكن",
 "Light": "فاتح",
 "Employee attrition": "تسرّب الموظفين",
 "The question": "السؤال",
 "The data": "البيانات",
 "KDD stages": "مراحل KDD",
 "Models": "النماذج",
 "The tree": "الشجرة",
 "Score an employee": "قيّم موظفاً",
 "Why they leave": "لماذا يغادرون",
 "Groups and rules": "المجموعات والقواعد",
 "Actions": "ما يجب عمله",
 "Limits": "الحدود",
 "Files": "الملفات",
 "Team": "الفريق",
 "Dashboard": "لوحة العرض",
 "Data Mining course project": "مشروع مقرر تنقيب البيانات",
 "Employee attrition: who leaves, and why": "تسرّب الموظفين: من يغادر، ولماذا",
 "One company's HR records, taken through the five KDD stages, to answer two questions: who is likely to leave, and what in the record says so before they do.": "سجلات الموارد البشرية لشركة واحدة، مأخوذة عبر مراحل KDD الخمس، للإجابة عن سؤالين: من المرجّح أن يغادر، وما الذي يقوله السجل قبل أن يغادر.",
 "People leave, and HR finds out when the notice arrives. The records already know.": "الناس يغادرون، وتعرف الموارد البشرية عند وصول الإشعار. أما السجلات فتعرف مسبقاً.",
 "of the 1,470 employees left: 237 people. A replacement has to be hired and trained, and the first year is where the losses sit.": "من أصل 1,470 موظفاً غادروا: 237 شخصاً. يجب تعيين بديل وتدريبه، والسنة الأولى هي موضع الخسارة.",
 "This project takes one company's records through the five KDD stages, builds three classifiers to score who is likely to leave, and reads the result back as plain statements about the job: overtime, stock options, and how long someone has been there.": "يأخذ هذا المشروع سجلات شركة واحدة عبر مراحل KDD الخمس، ويبني ثلاثة مصنّفات لتقييم من المرجّح أن يغادر، ثم يقرأ النتيجة في صورة عبارات واضحة عن الوظيفة: العمل الإضافي، وحقوق الأسهم، ومدة بقاء الموظف.",
 "The data, and what was wrong with it": "البيانات، وما كان معطوباً فيها",
 "The file is 6,843 reviews of 1,470 people, and it could not be modelled as delivered.": "الملف يحتوي 6,843 مراجعة لـ 1,470 شخصاً، ولم يكن صالحاً للنمذجة كما وصل.",
 "employees in the model, after integration and cleaning, with 37 features each.": "موظفاً في النموذج، بعد الدمج والتنظيف، ولكل منهم 37 خاصية.",
 "The three files the project works from": "الملفات الثلاثة التي يعمل عليها المشروع",
 "File": "الملف",
 "What it holds": "ما يحتويه",
 "Size": "الحجم",
 "One row per employee, the master record": "صف لكل موظف، وهو السجل الأساسي",
 "1,470 employees": "1,470 موظفاً",
 "Performance reviews as delivered": "مراجعات الأداء كما وصلت",
 "6,843 rows, 40 columns": "6,843 صفاً، 40 عموداً",
 "The review file after the team's cleaning": "ملف المراجعات بعد تنظيف الفريق",
 "6,709 rows, 45 columns": "6,709 صفوف، 45 عموداً",
 "What was wrong with the raw file:": "ما كان معطوباً في الملف الخام:",
 "A row is one review, not one employee. The same person appears up to 12 times with the same salary, job role and label, so counting rows counts people many times over.": "الصف هو مراجعة واحدة، لا موظف واحد. الشخص نفسه يظهر حتى 12 مرة بالراتب والمسمى والتصنيف نفسه، لذا فإن عدّ الصفوف يعدّ الأشخاص مرات عديدة.",
 "134 rows are exact duplicates, and the department column carries 14 spellings for a handful of departments.": "134 صفاً مكررة تماماً، وعمود الإدارة يحمل 14 كتابة مختلفة لعدد قليل من الإدارات.",
 "921 cells are empty.": "921 خانة فارغة.",
 "186 employees carry two different attrition labels inside their own reviews.": "186 موظفاً يحملون تصنيفَي تسرّب مختلفين داخل مراجعاتهم نفسها.",
 "The hire date and the review date contradict each other on 1,125 rows, so neither date can be trusted for tenure.": "تاريخ التعيين وتاريخ المراجعة يتناقضان في 1,125 صفاً، فلا يمكن الاعتماد على أي منهما لحساب مدة الخدمة.",
 "Salary is strongly skewed: across the 1,470 employees the mean is $112,956 and the median $71,199, so the mean describes almost nobody.": "الراتب منحرف بقوة: عبر 1,470 موظفاً يبلغ المتوسط 112,956 دولاراً والوسيط 71,199 دولاراً، فالمتوسط لا يصف أحداً تقريباً.",
 "Python": "Python",
 "HR_attrition_final.ipynb": "HR_attrition_final.ipynb",
 "Show all 46 lines": "اعرض كل الـ 46 سطراً",
 "The five KDD stages": "مراحل KDD الخمس",
 "Five stages, each one fixing what the stage before it left behind.": "خمس مراحل، كل واحدة تصلح ما تركته المرحلة السابقة.",
 "features the models see: the record before anyone leaves, and nothing a manager cannot act on.": "خاصية يراها النموذج: السجل قبل أن يغادر أحد، ولا شيء خارج قدرة المدير على التصرف فيه.",
 "Selection and integration.": "الاختيار والتكامل.",
 "The employee table is the master record. The eight score columns are averaged per person so each employee has one value, then the two are joined on the employee ID. Reviews with no usable date go first, 6,575 of the 6,709 remain, and 1,276 employees match. Dropping rows with missing values leaves 1,271.": "جدول الموظفين هو السجل الأساسي. تُحسب متوسطات أعمدة الدرجات الثمانية لكل شخص ليكون لكل موظف قيمة واحدة، ثم يُدمج الجدولان على معرّف الموظف. تُستبعد أولاً المراجعات بلا تاريخ صالح، فيبقى 6,575 من 6,709، ويتطابق 1,276 موظفاً. وبعد حذف الصفوف ذات القيم الناقصة يبقى 1,271.",
 "Cleaning.": "التنظيف.",
 "The label comes from the employee table, because the review file disagrees with itself. Tenure comes from the recorded years at the company and the dates are not used. Gender, ethnicity, state and education field are dropped, because a manager cannot act on them.": "يُؤخذ التصنيف من جدول الموظفين، لأن ملف المراجعات يناقض نفسه. وتُحسب مدة الخدمة من السنوات المسجلة في الشركة دون استخدام التواريخ. وتُستبعد خصائص الجنس والعرق والولاية ومجال التعليم، لأن المدير لا يستطيع التصرف بناءً عليها.",
 "Transformation.": "التحويل.",
 "Each text column becomes one 0/1 column per category, with one category left out of each group because the others already tell you it. One feature is built: the training gap, how many of the offered trainings the employee did not take.": "يتحول كل عمود نصي إلى عمود 0/1 لكل فئة، مع استبعاد فئة واحدة من كل مجموعة لأن البقية تدل عليها. وتُبنى خاصية واحدة: فجوة التدريب، أي عدد الدورات المعروضة التي لم يحضرها الموظف.",
 "Data mining.": "تنقيب البيانات.",
 "Three classifiers on a 75/25 split: k-nearest neighbours with k=5, Gaussian naive Bayes, and a decision tree of depth 4 with balanced class weights. Then k-means, association rules, and a linear regression that predicts salary.": "ثلاثة مصنّفات على تقسيم 75/25: أقرب الجيران k=5، وبايز الساذج الغاوسي، وشجرة قرار بعمق 4 بأوزان فئات متوازنة. ثم k-means وقواعد الترابط وانحدار خطي يتنبأ بالراتب.",
 "Evaluation and interpretation.": "التقييم والتفسير.",
 "Precision, recall and confusion matrices on the 25% test set, feature importance from the tree, a profile for each cluster, and lift for each rule.": "الدقة والاستدعاء ومصفوفات الالتباس على مجموعة الاختبار 25%، وأهمية الخصائص من الشجرة، ووصف لكل مجموعة، ومعامل الرفع لكل قاعدة.",
 "Show all 15 lines": "اعرض كل الـ 15 سطراً",
 "The three models compared": "النماذج الثلاثة في مقارنة",
 "Three classifiers on the same split, and the tree is the one that finds the leavers.": "ثلاثة مصنّفات على التقسيم نفسه، والشجرة هي التي تجد المغادرين.",
 "51 of 59": "51 من 59",
 "leavers caught by the depth-4 tree in the test set, against 40 for k-nearest neighbours and 41 for Gaussian naive Bayes.": "مغادراً التقطتها شجرة العمق 4 في مجموعة الاختبار، مقابل 40 لأقرب الجيران و41 لبايز الساذج الغاوسي.",
 "The split was 75/25, with the leaver share kept the same in both halves. The test set holds 318 employees, 59 of whom left. A model that always answers \"stayed\" is right 81.4% of the time, so accuracy on its own says very little.": "كان التقسيم 75/25، مع الحفاظ على نسبة المغادرين نفسها في النصفين. تضم مجموعة الاختبار 318 موظفاً، غادر منهم 59. والنموذج الذي يجيب دائماً \"بقي\" يكون صحيحاً في 81.4% من الحالات، فالدقة وحدها لا تقول شيئاً يُذكر.",
 "On the 25% test set: 318 employees, 59 leavers. Precision and recall are read for the leaver class.": "على مجموعة الاختبار 25%: 318 موظفاً، 59 مغادراً. تُقرأ الدقة والاستدعاء لفئة المغادرين.",
 "Model": "النموذج",
 "Accuracy": "الدقة",
 "Precision": "الإحكام",
 "Recall": "الاستدعاء",
 "Leavers caught": "المغادرون المكتشفون",
 "Always \"stayed\"": "دائماً \"بقي\"",
 "0 of 59": "0 من 59",
 "K-nearest neighbours, k=5": "أقرب الجيران، k=5",
 "40 of 59": "40 من 59",
 "Gaussian naive Bayes": "بايز الساذج الغاوسي",
 "41 of 59": "41 من 59",
 "Decision tree, depth 4": "شجرة القرار، العمق 4",
 "The tree's confusion matrix on the test set: 216 of 259 stayers called correctly, 43 called wrongly, 51 of 59 leavers caught, 8 missed.": "مصفوفة الالتباس للشجرة على مجموعة الاختبار: 216 من 259 من الباقين صُنّفوا صحيحاً، و43 خطأً، و51 من 59 مغادراً التُقطوا، و8 فاتوا.",
 "The tree finds 51 of the 59 leavers and also flags 43 of the 259 people who stayed. That is the price of finding that many, and it is still a short enough list for HR to work through.": "تجد الشجرة 51 من 59 مغادراً، وتشير أيضاً إلى 43 من 259 شخصاً بقوا. هذا هو الثمن مقابل اكتشاف هذا العدد، والقائمة تبقى قصيرة بما يكفي لتعمل عليها الموارد البشرية.",
 "Show all 43 lines": "اعرض كل الـ 43 سطراً",
 "Reading the tree": "قراءة الشجرة",
 "The tree asks four yes/no questions, and the first one it picks is years since last promotion.": "تطرح الشجرة أربعة أسئلة بنعم/لا، وأول سؤال تختاره هو سنوات منذ آخر ترقية.",
 "importance of years since last promotion. The training gap follows at 0.103 and overtime at 0.096, and everything else is under 0.09.": "أهمية لسنوات منذ آخر ترقية. وتأتي فجوة التدريب بعدها بـ 0.103 والعمل الإضافي بـ 0.096، وكل ما عدا ذلك أقل من 0.09.",
 "The fitted tree. Scroll sideways on a phone.": "الشجرة المدرَّبة. مرّر أفقياً على الهاتف.",
 "The tree's three strongest inputs, out of the 37 features": "أقوى ثلاثة مدخلات في الشجرة، من بين 37 خاصية",
 "Feature": "الخاصية",
 "Importance": "الأهمية",
 "Years since last promotion": "سنوات منذ آخر ترقية",
 "Training gap": "فجوة التدريب",
 "Overtime": "العمل الإضافي",
 "One employee scored through the tree: 27 years old, two years at the company, promoted last year, no overtime, one of two trainings taken. The tree predicts this person leaves, with probability 0.931. Change the trainings taken to zero and the same tree answers stayed at 0.0. One input moves the answer from 0.93 to 0.00, which is worth knowing before a score like this is used on a real person.": "موظف واحد يُقيَّم عبر الشجرة: عمره 27 سنة، وسنتان في الشركة، ورُقّي العام الماضي، ولا يعمل إضافياً، وأتمّ دورة من دورتين معروضتين. تتوقع الشجرة أن هذا الشخص يغادر باحتمال 0.931. اجعل الدورات المأخوذة صفراً، فيجيب النموذج نفسه \"بقي\" عند 0.0. مدخل واحد ينقل الجواب من 0.93 إلى 0.00، وهذا جدير بالمعرفة قبل استخدام درجة كهذه على شخص حقيقي.",
 "Show all 8 lines": "اعرض كل الـ 8 أسطر",
 "The same tree, running in this page: move one input and the answer changes.": "الشجرة نفسها تعمل داخل هذه الصفحة: حرّك مدخلاً واحداً يتغير الجواب.",
 "Years at the company": "السنوات في الشركة",
 "Trainings offered": "الدورات المعروضة",
 "Trainings taken": "الدورات المأخوذة",
 "Training gap:": "فجوة التدريب:",
 "Works overtime": "يعمل إضافياً",
 "No": "لا",
 "Yes": "نعم",
 "Education level, 1 to 5": "مستوى التعليم، من 1 إلى 5",
 "Back to the notebook example": "عودة إلى مثال الدفتر",
 "Chance of leaving": "احتمال المغادرة",
 "Predicted to leave": "متوقع أن يغادر",
 "Predicted to stay": "متوقع أن يبقى",
 "The path the tree took": "المسار الذي سلكته الشجرة",
 "The row starts at the notebook's example employee: 27 years old, salary 58,000, one year in the most recent role, one year with the current manager, single, a software engineer in the technology department, self and manager ratings of 4, satisfaction scores of 4 and 3, 8 km from work, no stock options. Anything not shown on the left stays at those values. Set trainings taken to 0 and the same tree answers 0.0, stayed.": "يبدأ الصف من الموظف المثال في الدفتر: عمره 27 سنة، وراتبه 58,000، وسنة في الدور الأخير، وسنة مع المدير الحالي، وأعزب، ومهندس برمجيات في إدارة التقنية، وتقييمه الذاتي وتقييم مديره 4، ودرجتا الرضا 4 و3، ويبعد 8 كم عن العمل، ولا يملك حقوق أسهم. أي قيمة غير ظاهرة على اليمين تبقى كما هي. اجعل الدورات المأخوذة 0، فيجيب النموذج نفسه 0.0، بقي.",
 "Stock option level is fixed at 0 here because this tree never splits on it, even though the factor table shows the link. The splits are written into the page, so it scores with no server and no connection.": "مستوى حقوق الأسهم مثبّت عند 0 هنا لأن الشجرة لا تنقسم عليه أبداً، مع أن جدول العوامل يُظهر العلاقة. الانقسامات مكتوبة داخل الصفحة، لذا يقيّم دون خادم ودون اتصال.",
 "Show all 23 lines": "اعرض كل الـ 23 سطراً",
 "Overtime, stock options and the first year are where the difference sits.": "العمل الإضافي وحقوق الأسهم والسنة الأولى هي موضع الفرق.",
 "of the employees working overtime left, against 12.2% of those who do not.": "من الموظفين الذين يعملون إضافياً غادروا، مقابل 12.2% من الذين لا يعملون.",
 "The same numbers as a chart, with the overall rate of 18.6% in red.": "الأرقام نفسها في رسم بياني، مع المعدل العام 18.6% باللون الأحمر.",
 "Attrition inside each group, against an overall rate of 18.6%": "التسرّب داخل كل مجموعة، مقابل معدل عام 18.6%",
 "Factor": "العامل",
 "Group": "المجموعة",
 "Employees": "الموظفون",
 "Left": "غادروا",
 "works overtime": "يعمل إضافياً",
 "does not": "لا يعمل",
 "Stock options": "حقوق الأسهم",
 "none": "لا شيء",
 "first level": "المستوى الأول",
 "Tenure": "مدة الخدمة",
 "first year": "السنة الأولى",
 "2 to 3 years": "من 2 إلى 3 سنوات",
 "4 to 6 years": "من 4 إلى 6 سنوات",
 "7 to 10 years": "من 7 إلى 10 سنوات",
 "A chi-square test of overtime against attrition gives 81.78 with one degree of freedom and p ≈ 1.5 × 10⁻¹⁹, so the gap between 34.1% and 12.2% is not chance in this sample.": "يعطي اختبار كاي مربع للعمل الإضافي مقابل التسرّب 81.78 بدرجة حرية واحدة و p ≈ 1.5 × 10⁻¹⁹، فالفرق بين 34.1% و12.2% ليس صدفة في هذه العينة.",
 "Show all 24 lines": "اعرض كل الـ 24 سطراً",
 "Left to itself, the data separates the employees into three groups, and the youngest one loses a third of its people.": "إذا تُركت للبيانات نفسها، فهي تفصل الموظفين إلى ثلاث مجموعات، وأصغرها تفقد ثلث أفرادها.",
 "lift on the strongest rule: first year and no stock options leads to left, with 79.4% confidence.": "معامل رفع على أقوى قاعدة: السنة الأولى مع غياب حقوق الأسهم تؤدي إلى المغادرة بثقة 79.4%.",
 "K-means with k=3 on the five numeric columns, silhouette score 0.339.": "خوارزمية k-means بـ k=3 على الأعمدة الرقمية الخمسة، ودرجة الظل 0.339.",
 "The three clusters, in the order of the chart above": "المجموعات الثلاث، بترتيب الرسم أعلاه",
 "Cluster": "المجموعة",
 "Average age": "متوسط العمر",
 "Average tenure": "متوسط مدة الخدمة",
 "Average salary": "متوسط الراتب",
 "0, higher paid": "0، أعلى أجراً",
 "4.4 years": "4.4 سنة",
 "1, youngest and largest": "1، الأصغر والأكبر",
 "3.3 years": "3.3 سنة",
 "2, long-tenured": "2، الأطول خدمة",
 "8.4 years": "8.4 سنة",
 "The six strongest rules that end in \"left\", ranked by lift. Scroll sideways on a phone.": "أقوى ست قواعد تنتهي بـ \"غادر\"، مرتبة بمعامل الرفع. مرّر أفقياً على الهاتف.",
 "Of the employees in their first year who hold no stock options, 79.4% left. That group is 6.4% of the data, and the rule has a lift of 4.26, which means it is 4.26 times better than guessing the base rate. No other rule comes close.": "من الموظفين في سنتهم الأولى الذين لا يملكون حقوق أسهم، غادر 79.4%. تمثل هذه المجموعة 6.4% من البيانات، ومعامل رفع القاعدة 4.26، أي أنها أفضل 4.26 مرة من تخمين المعدل الأساسي. ولا تقترب أي قاعدة أخرى من ذلك.",
 "Show all 61 lines": "اعرض كل الـ 61 سطراً",
 "What to do": "ما يجب عمله",
 "Four things to do, and all of them are aimed at the first year.": "أربعة أمور يجب عملها، وكلها موجّهة إلى السنة الأولى.",
 "of first-year employees left, against 4.3% of those past seven years.": "من موظفي السنة الأولى غادروا، مقابل 4.3% ممن تجاوزوا سبع سنوات.",
 "Put the effort into the first year.": "ضع الجهد في السنة الأولى.",
 "Whatever the exit interviews say, the first twelve months is where the losses are.": "مهما قالوا في مقابلات المغادرة، الاثنا عشر شهراً الأولى هي موضع الخسارة.",
 "Treat overtime as a warning sign, not a habit.": "تعامل مع العمل الإضافي كإشارة تحذير، لا كعادة.",
 "34.1% against 12.2%, and the chi-square test says the gap is real.": "34.1% مقابل 12.2%، واختبار كاي مربع يقول إن الفرق حقيقي.",
 "Give stock options where the budget allows.": "امنح حقوق الأسهم حيث تسمح الميزانية.",
 "27.7% of employees with none left, against 11.0% at the first level.": "27.7% من الموظفين بلا حقوق أسهم غادروا، مقابل 11.0% في المستوى الأول.",
 "Work the tree's list, not the whole workforce.": "اعمل على قائمة الشجرة، لا على القوى العاملة كلها.",
 "It catches 51 of 59 leavers and flags 43 of 259 who stay, so HR gets a short list to call.": "تلتقط 51 من 59 مغادراً وتشير إلى 43 من 259 بقوا، فتحصل الموارد البشرية على قائمة قصيرة للاتصال.",
 "What this cannot tell you": "ما لا يمكن لهذا أن يقوله لك",
 "These are associations in one company's records, not causes.": "هذه ارتباطات في سجلات شركة واحدة، وليست أسباباً.",
 "rows where the hire date and the review date disagree, so the model uses the recorded years instead of the dates.": "صفاً يتناقض فيه تاريخ التعيين مع تاريخ المراجعة، فيستخدم النموذج السنوات المسجلة بدل التواريخ.",
 "Nothing here shows that the promotion gap makes people leave. It shows the two move together in this company.": "لا شيء هنا يُظهر أن فجوة الترقية تجعل الناس يغادرون. إنه يُظهر أن الأمرين يتحركان معاً في هذه الشركة.",
 "1,271 of the 1,470 employees are in the model. The rest have no usable review record, and nothing here describes them.": "1,271 من 1,470 موظفاً داخل النموذج. الباقون بلا سجل مراجعة صالح، ولا شيء هنا يصفهم.",
 "The first-year rate of 69.1% sits far above everything else in the data. The case claims the pattern, not its reason.": "معدل السنة الأولى 69.1% يقع أعلى بكثير من كل شيء آخر في البيانات. والحالة تدّعي النمط، لا سببه.",
 "The test set holds 59 leavers, and one depth-4 tree moves from 0.931 to 0.0 on a single input. The scores order people usefully; they are not calibrated probabilities.": "تضم مجموعة الاختبار 59 مغادراً، وشجرة بعمق 4 تنتقل من 0.931 إلى 0.0 بمدخل واحد. الدرجات ترتب الأشخاص بفائدة، لكنها ليست احتمالات معايَرة.",
 "Salary is skewed and one cluster is a small group of 169 very high earners, so averages across clusters say little about a typical employee.": "الراتب منحرف وإحدى المجموعات فئة صغيرة من 169 عالي الأجر جداً، فالمتوسطات عبر المجموعات لا تقول الكثير عن موظف نموذجي.",
 "The notebook and the slides": "الدفتر والشرائح",
 "Everything on this page comes from the notebook, which runs end to end on the three CSV files.": "كل ما في هذه الصفحة يأتي من الدفتر، الذي يعمل من البداية إلى النهاية على ملفات CSV الثلاثة.",
 "The full case study, 26 sections, with the charts.": "دراسة الحالة الكاملة، 26 قسماً، مع الرسوم.",
 "The slides, kept as a backup for the discussion.": "الشرائح، محفوظة كاحتياطي للمناقشة.",
 "The repository": "المستودع",
 "The notebook, the slides and the three CSV files.": "الدفتر والشرائح وملفات CSV الثلاثة.",
 "The team": "الفريق",
 "Data Mining course project, December 2026.": "مشروع مقرر تنقيب البيانات، ديسمبر 2026.",
 "Every number on this page comes from running the notebook above on the three CSV files in the same repository.": "كل رقم في هذه الصفحة ناتج عن تشغيل الدفتر أعلاه على ملفات CSV الثلاثة في المستودع نفسه.",
 "Sections": "الأقسام",
 "Display options": "خيارات العرض",
 "Switch to the dark theme": "التبديل إلى الوضع الداكن",
 "Switch to the light theme": "التبديل إلى الوضع الفاتح",
 "Switch to Arabic": "التبديل إلى العربية",
 "Switch to English": "التبديل إلى الإنجليزية",
 "Switch between light and dark": "التبديل بين الفاتح والداكن",
 "Switch language": "تغيير اللغة",
 "Confusion matrix for the decision tree: 216 people who stayed predicted stayed, 43 who stayed flagged as leaving, 8 leavers missed, 51 leavers caught.": "مصفوفة التباس لشجرة القرار: 216 شخصاً بقوا صُنّفوا كباقين، و43 من الباقين أُشير إليهم كمغادرين، و8 مغادرين فاتوا، و51 مغادراً التُقطوا.",
 "The fitted decision tree of depth 4, showing each split, the class counts at each node and the predicted class at each leaf.": "شجرة القرار المدرَّبة بعمق 4، تُظهر كل انقسام وعدد أفراد كل فئة في كل عقدة والفئة المتوقعة في كل ورقة.",
 "Horizontal bars of the attrition rate for each group, with the overall rate marked by a dashed red line.": "أعمدة أفقية لمعدل التسرّب في كل مجموعة، والمعدل العام محدد بخط أحمر متقطع.",
 "Three bar charts comparing the three clusters by average age, average salary and average years at the company.": "ثلاثة رسوم أعمدة تقارن المجموعات الثلاث بمتوسط العمر ومتوسط الراتب ومتوسط سنوات الخدمة.",
 "Bar chart of the six strongest association rules ranked by lift, with the lift of 1 marked by a dashed red line.": "رسم أعمدة لأقوى ست قواعد ترابط مرتبة بمعامل الرفع، ومعامل الرفع 1 محدد بخط أحمر متقطع.",
 "The case study": "دراسة الحالة",
 "The models": "النماذج",
 "The segments": "المجموعات",
 "The limits": "الحدود",
 "Dashboard: the notebook on one screen": "لوحة العرض: الدفتر في شاشة واحدة",
 "Every chart and table from HR_attrition_final.ipynb, grouped by the question it answers: the data, the models, why people leave, the segments, and what this cannot tell you.": "كل رسم وجدول من HR_attrition_final.ipynb، مجموعة بحسب السؤال الذي تجيب عنه: البيانات، والنماذج، ولماذا يغادر الناس، والمجموعات، وما لا يمكن لهذا أن يقوله.",
 "On a phone the wide charts scroll sideways.": "على الهاتف تُمرَّر الرسوم العريضة أفقياً.",
 "employees in the record": "موظفاً في السجل",
 "of them left": "منهم غادروا",
 "attrition in the record": "نسبة التسرّب في السجل",
 "employees in the model": "موظفاً في النموذج",
 "features per employee": "خاصية لكل موظف",
 "One salary column explains most of what is awkward in this file.": "عمود الراتب وحده يفسّر معظم ما هو مربك في هذا الملف.",
 "Salary across the 1,271 employees in the model": "الراتب عبر 1,271 موظفاً في النموذج",
 "median salary against a mean of $113,991, with the highest paid employee at $547,204. The mean sits above most of the file, so averages over salary describe almost nobody.": "وسيط الراتب مقابل متوسط 113,991 دولاراً، وأعلى أجر عند 547,204 دولاراً. المتوسط يقع فوق معظم الملف، فالمتوسطات على الراتب لا تصف أحداً تقريباً.",
 "What was wrong with the file before modelling": "ما كان معطوباً في الملف قبل النمذجة",
 "reviews in the raw file, up to 12 per person": "مراجعة في الملف الخام، حتى 12 لكل شخص",
 "exact duplicate rows": "صفاً مكرراً تماماً",
 "spellings for a handful of departments": "كتابة مختلفة لعدد قليل من الإدارات",
 "empty cells": "خانة فارغة",
 "employees labelled both ways inside their own reviews": "موظفاً مصنّفاً بالوجهين داخل مراجعاته",
 "rows left after integration, cleaning and the 37 features": "صفاً يبقى بعد الدمج والتنظيف والخصائص الـ 37",
 "employees carry two different attrition labels in their own reviews, so the label is taken from the employee table and the review file is used only for its scores.": "موظفاً يحملون تصنيفَي تسرّب مختلفين في مراجعاتهم، فيُؤخذ التصنيف من جدول الموظفين ويُستخدم ملف المراجعات لدرجاته فقط.",
 "Model comparison, 25% test set": "مقارنة النماذج، مجموعة اختبار 25%",
 "318 employees in the test set, 59 of whom left. Precision and recall are read for the leaver class.": "318 موظفاً في مجموعة الاختبار، غادر منهم 59. تُقرأ الدقة والاستدعاء لفئة المغادرين.",
 "Caught": "المكتشفون",
 "leavers caught by the tree, against 40 for k-nearest neighbours and 41 for naive Bayes. Answering \"stayed\" every time already scores 81.4%.": "مغادراً التقطتها الشجرة، مقابل 40 لأقرب الجيران و41 لبايز الساذج. والجواب الدائم بـ \"بقي\" يحقق 81.4% أصلاً.",
 "The tree's confusion matrix": "مصفوفة الالتباس للشجرة",
 "of the 259 people who stayed are flagged as leaving. That is the price of catching 51 of the 59 leavers, and it is still a short list to work through.": "من 259 شخصاً بقوا يُشار إليهم كمغادرين. هذا ثمن التقاط 51 من 59 مغادراً، والقائمة تبقى قصيرة للعمل عليها.",
 "The fitted decision tree": "شجرة القرار المدرَّبة",
 "The first question is": "السؤال الأول هو",
 "1.5 years": "1.5 سنة",
 "since the last promotion, and its left branch is where the leavers go: training gap, then trainings taken. The leaves are small at this size: scroll sideways, or": "منذ آخر ترقية، وفرعه الأيسر هو حيث يذهب المغادرون: فجوة التدريب، ثم الدورات المأخوذة. الأوراق صغيرة بهذا الحجم: مرّر أفقياً، أو",
 "open the tree full size": "افتح الشجرة بالحجم الكامل",
 "to read them.": "لقراءتها.",
 "Feature importance, top 10 of the 37 features": "أهمية الخصائص، أعلى 10 من 37 خاصية",
 "Job satisfaction": "الرضا الوظيفي",
 "Distance from home": "المسافة من المنزل",
 "Manager rating": "تقييم المدير",
 "Relationship satisfaction": "الرضا في العلاقات",
 "for years since last promotion alone. The other 36 features share 0.515, and the 27 below the top ten add up to 0.005.": "لسنوات منذ آخر ترقية وحدها. وتتقاسم الخصائص الـ 36 الأخرى 0.515، والـ 27 التي تحت العشرة الأولى مجموعها 0.005.",
 "Attrition inside each group, against the overall rate of 18.6%": "التسرّب داخل كل مجموعة، مقابل المعدل العام 18.6%",
 "of employees in their first year left, against 4.3% of those past seven years. Overtime splits 34.1% from 12.2%, and no stock options 27.7% from 11.0%.": "من موظفي السنة الأولى غادروا، مقابل 4.3% ممن تجاوزوا سبع سنوات. والعمل الإضافي يفصل 34.1% عن 12.2%، وغياب حقوق الأسهم يفصل 27.7% عن 11.0%.",
 "The same numbers as a table": "الأرقام نفسها في جدول",
 "Attrition inside each group, out of 1,271 employees in the model": "التسرّب داخل كل مجموعة، من 1,271 موظفاً في النموذج",
 "Overtime: works overtime": "العمل الإضافي: يعمل إضافياً",
 "Overtime: does not": "العمل الإضافي: لا يعمل",
 "Stock options: none": "حقوق الأسهم: لا شيء",
 "Stock options: first level": "حقوق الأسهم: المستوى الأول",
 "Stock options: second level": "حقوق الأسهم: المستوى الثاني",
 "Stock options: third level": "حقوق الأسهم: المستوى الثالث",
 "Tenure: first year": "مدة الخدمة: السنة الأولى",
 "Tenure: 2 to 3 years": "مدة الخدمة: من 2 إلى 3 سنوات",
 "Tenure: 4 to 6 years": "مدة الخدمة: من 4 إلى 6 سنوات",
 "Tenure: 7 to 10 years": "مدة الخدمة: من 7 إلى 10 سنوات",
 "against 12.2% for overtime is the widest split outside tenure, and the groups add up to the 1,271 employees in the model.": "مقابل 12.2% للعمل الإضافي هو أوسع فرق خارج مدة الخدمة، والمجموعات تجمع إلى 1,271 موظفاً في النموذج.",
 "The test behind the overtime gap": "الاختبار وراء فجوة العمل الإضافي",
 "chi-square": "كاي مربع",
 "degree of freedom": "درجة حرية",
 "p value": "قيمة p",
 "The test compares the overtime groups against the overall rate. A value of 81.78 on one degree of freedom would almost never turn up by chance: the exact p is": "يقارن الاختبار مجموعتَي العمل الإضافي بالمعدل العام. وقيمة 81.78 بدرجة حرية واحدة لا تظهر بالصدفة إلا نادراً: القيمة الدقيقة لـ p هي",
 "So the gap between": "إذن الفرق بين",
 "and 12.2% is not sampling noise. It says the two move together in this company; it does not say the overtime causes the leaving.": "و12.2% ليس ضجيجاً في العينة. إنه يقول إن الأمرين يتحركان معاً في هذه الشركة، ولا يقول إن العمل الإضافي سبب المغادرة.",
 "K-means with k=3 on the five numeric columns": "خوارزمية k-means بـ k=3 على الأعمدة الرقمية الخمسة",
 "of the 662 employees in cluster 1 left, against 10.7% in the high-salary cluster and 4.8% in the long-tenured one.": "من 662 موظفاً في المجموعة 1 غادروا، مقابل 10.7% في مجموعة الرواتب العالية و4.8% في مجموعة الخدمة الطويلة.",
 "The three clusters": "المجموعات الثلاث",
 "In the order of the chart above": "بترتيب الرسم أعلاه",
 "Avg age": "متوسط العمر",
 "Avg tenure": "متوسط الخدمة",
 "Avg salary": "متوسط الراتب",
 "Silhouette": "درجة الظل",
 "at k=3, against 0.321 for two groups, 0.277 for four, 0.257 for five and 0.256 for six.": "عند k=3، مقابل 0.321 لمجموعتين، و0.277 لأربع، و0.257 لخمس، و0.256 لست.",
 "PCA: the five numeric columns in two components": "تحليل المكوّنات الرئيسية: الأعمدة الرقمية الخمسة في مكوّنين",
 "The two components keep": "يحتفظ المكوّنان بـ",
 "of the variance, 47.0% in the first and 22.9% in the second. The leavers sit at the low end of the first component rather than in a cloud of their own.": "من التباين، 47.0% في الأول و22.9% في الثاني. والمغادرون يقعون في الطرف المنخفض من المكوّن الأول، لا في سحابة خاصة بهم.",
 "Association rules that end in \"left\"": "قواعد الترابط التي تنتهي بـ \"غادر\"",
 "16 rules end in \"left\". These are the five with the highest lift.": "16 قاعدة تنتهي بـ \"غادر\". وهذه الخمس الأعلى في معامل الرفع.",
 "Rule": "القاعدة",
 "Support": "الدعم",
 "Confidence": "الثقة",
 "Lift": "معامل الرفع",
 "first year, no stock options → left": "السنة الأولى، بلا حقوق أسهم ← غادر",
 "overtime, single → left, no stock options": "عمل إضافي، أعزب ← غادر، بلا حقوق أسهم",
 "first year → left, single": "السنة الأولى ← غادر، أعزب",
 "first year, single → left": "السنة الأولى، أعزب ← غادر",
 "no stock options, overtime → left, single": "بلا حقوق أسهم، عمل إضافي ← غادر، أعزب",
 "of the employees in their first year with no stock options left, and the rule has a lift of 4.26 on 6.4% of the data. No other rule comes close.": "من الموظفين في سنتهم الأولى بلا حقوق أسهم غادروا، ومعامل رفع القاعدة 4.26 على 6.4% من البيانات. ولا تقترب أي قاعدة أخرى.",
 "190 employees have no usable review record, so nothing here describes them.": "190 موظفاً بلا سجل مراجعة صالح، فلا شيء هنا يصفهم.",
 "The hire dates disagree with the review dates, so tenure comes from the recorded years at the company and the dates are not used.": "تواريخ التعيين تتناقض مع تواريخ المراجعة، فتُحسب مدة الخدمة من السنوات المسجلة في الشركة ولا تُستخدم التواريخ.",
 "Salary is skewed and one cluster is 169 very high earners, so averages across clusters say little about a typical employee.": "الراتب منحرف وإحدى المجموعات 169 عالي الأجر جداً، فالمتوسطات عبر المجموعات لا تقول الكثير عن موظف نموذجي.",
 "The test set holds 59 leavers, and the scores order people usefully rather than giving calibrated probabilities.": "تضم مجموعة الاختبار 59 مغادراً، والدرجات ترتب الأشخاص بفائدة بدل تقديم احتمالات معايَرة.",
 "employees are outside the model, so every rate on this page is a rate over 1,271 people, not over the whole company.": "موظفاً خارج النموذج، فكل معدل في هذه الصفحة هو معدل على 1,271 شخصاً، لا على الشركة كلها.",
 "One input, two answers": "مدخل واحد، جوابان",
 "The notebook scores one employee through the tree: 27 years old, two years at the company, promoted last year, no overtime, one of two trainings taken. The tree answers \"leaves\" with probability 0.931. Set the trainings taken to zero and the same tree answers \"stayed\" at 0.000.": "يقيّم الدفتر موظفاً واحداً عبر الشجرة: عمره 27 سنة، وسنتان في الشركة، ورُقّي العام الماضي، ولا يعمل إضافياً، وأتمّ دورة من دورتين. يجيب النموذج \"يغادر\" باحتمال 0.931. اجعل الدورات المأخوذة صفراً، فيجيب النموذج نفسه \"بقي\" عند 0.000.",
 "Stock option level stays at 0 in that example because this tree never splits on it, even though the factor table shows the link.": "يبقى مستوى حقوق الأسهم 0 في ذلك المثال لأن الشجرة لا تنقسم عليه أبداً، مع أن جدول العوامل يُظهر العلاقة.",
 "One input moves the answer from": "مدخل واحد ينقل الجواب من",
 "to": "إلى",
 ", which is worth knowing before a score like this is used on a real person.": "، وهذا جدير بالمعرفة قبل استخدام درجة كهذه على شخص حقيقي.",
 "Back to the case study": "عودة إلى دراسة الحالة",
 "Every chart and number on this page comes from HR_attrition_final.ipynb, run on the three CSV files in the same repository.": "كل رسم ورقم في هذه الصفحة يأتي من HR_attrition_final.ipynb، مشغّلاً على ملفات CSV الثلاثة في المستودع نفسه.",
 "Headline numbers": "الأرقام الرئيسية",
 "Left: a box plot of salary with a long tail of outliers up to 547,000. Right: a histogram of salary showing a steep peak under 100,000 and a thin tail to 547,000.": "يساراً: صندوق توزيع للراتب بذيل طويل من القيم الشاذة حتى 547,000. يميناً: مدرّج تكراري للراتب يظهر قمة حادة تحت 100,000 وذيلاً رفيعاً حتى 547,000.",
 "Confusion matrix for the decision tree: 216 stayers predicted stayed, 43 stayers predicted left, 8 leavers predicted stayed, 51 leavers predicted left.": "مصفوفة التباس لشجرة القرار: 216 من الباقين صُنّفوا كباقين، و43 من الباقين صُنّفوا كمغادرين، و8 من المغادرين صُنّفوا كباقين، و51 من المغادرين صُنّفوا كمغادرين.",
 "The fitted decision tree of depth 4: the root splits on years since last promotion at 1.5, then training gap, trainings taken, education, job role, years at the company, job satisfaction, self rating, distance from home, manager rating and relationship satisfaction, with the class counts and predicted class at every leaf.": "شجرة القرار المدرَّبة بعمق 4: الجذر ينقسم على سنوات منذ آخر ترقية عند 1.5، ثم فجوة التدريب، والدورات المأخوذة، والتعليم، والدور الوظيفي، والسنوات في الشركة، والرضا الوظيفي، والتقييم الذاتي، والمسافة من المنزل، وتقييم المدير، والرضا في العلاقات، مع عدد أفراد كل فئة والفئة المتوقعة في كل ورقة.",
 "Horizontal bars of attrition percentage for overtime, stock option level and tenure groups, with the overall rate of 18.6% marked by a dashed red line. Tenure of one year or less is the longest bar at 69.1%.": "أعمدة أفقية لنسبة التسرّب لمجموعات العمل الإضافي ومستوى حقوق الأسهم ومدة الخدمة، والمعدل العام 18.6% محدد بخط أحمر متقطع. ومدة الخدمة سنة أو أقل هي أطول عمود عند 69.1%.",
 "Three bar charts comparing the three clusters on average age, average salary and average years at the company. Cluster 0 has the highest salary, cluster 1 the lowest age and salary, cluster 2 the longest tenure.": "ثلاثة رسوم أعمدة تقارن المجموعات الثلاث في متوسط العمر ومتوسط الراتب ومتوسط سنوات الخدمة. المجموعة 0 الأعلى راتباً، والمجموعة 1 الأقل عمراً وراتباً، والمجموعة 2 الأطول خدمة.",
 "Scatter plot of the employees on the first two principal components, coloured yellow for leavers and purple for stayers. The leavers sit mostly on the low side of the first component.": "مخطط انتشار للموظفين على المكوّنين الرئيسيين الأولين، بالأصفر للمغادرين والبنفسجي للباقين. ويقع المغادرون في الأغلب في الجانب المنخفض من المكوّن الأول.",
 "Bar chart of the six strongest association rules ranked by lift, from 4.26 down to about 3.8, with the lift of 1 marked by a dashed red line.": "رسم أعمدة لأقوى ست قواعد ترابط مرتبة بمعامل الرفع، من 4.26 إلى نحو 3.8، ومعامل الرفع 1 محدد بخط أحمر متقطع.",
 "Try the tree yourself": "جرّب الشجرة بنفسك",
 "Type a number in any row and the score below recalculates as you type.": "اكتب رقماً في أي صف، وتُحسب الدرجة أدناه من جديد أثناء الكتابة.",
 "The employee": "الموظف",
 "The nine inputs this tree actually splits on. Everything else stays at the notebook's example row.": "المدخلات التسعة التي تنقسم عليها هذه الشجرة فعلاً. وكل ما عداها يبقى كما في صف المثال بالدفتر.",
 "Input": "المدخل",
 "Value": "القيمة",
 "Range": "المدى",
 "Education level": "مستوى التعليم",
 "Stock option level": "مستوى حقوق الأسهم",
 "0 to 15": "0 إلى 15",
 "0 to 40": "0 إلى 40",
 "0 to 6": "0 إلى 6",
 "1 to 5": "1 إلى 5",
 "1 to 29": "1 إلى 29",
 "1 to 4": "1 إلى 4",
 "0 to 3": "0 إلى 3",
 "yes or no": "نعم أو لا",
 "The tree's answer": "جواب الشجرة",
 "The first question it asks": "أول سؤال تطرحه",
 "The tree is the one fitted in the notebook and it runs here, in this page, with no server. A score is an ordering, not a calibrated probability: 0.931 means \"this looks like the leavers in the training set\", not \"93.1% of people like this leave\".": "الشجرة هي نفسها المدرَّبة في الدفتر، وتعمل هنا داخل الصفحة بلا خادم. والدرجة ترتيب وليست احتمالاً معايَراً: 0.931 تعني \"هذا يشبه المغادرين في بيانات التدريب\"، ولا تعني \"93.1% ممن هم بهذه الصفات يغادرون\".",
 "Try the tree": "جرّب الشجرة",
 "Section list": "قائمة الأقسام",
 "Hide list": "إخفاء القائمة",
 "Show list": "إظهار القائمة",
 "Three classifiers on one split, and the tree is the one that finds the leavers.": "ثلاثة مصنّفات على تقسيم واحد، والشجرة هي التي تجد من يغادر.",
 "The notebook": "الدفتر",
 "The cells": "الخلايا",
 "All the code": "كل الكود",
 "Run the notebook, cell by cell": "شغّل الدفتر، خلية بخلية",
 "Every cell of the attrition notebook, in the order he wrote them, running in this page. Edit a cell, run it, put it back. The Python runs in the browser; nothing is sent anywhere.": "كل خلية من دفتر التسرّب، بالترتيب الذي كُتبت به، تعمل داخل هذه الصفحة. عدّل خلية، شغّلها، ثم أعدها. بايثون يعمل في المتصفح، ولا يُرسل شيء إلى أي مكان.",
 "Engine": "المحرّك",
 "Fetching the notebook": "جارٍ تحميل الدفتر",
 "Loading the Python runtime": "جارٍ تحميل بيئة بايثون",
 "Loading the scientific stack": "جارٍ تحميل حزم التحليل",
 "Installing the extra package": "جارٍ تثبيت الحزمة الإضافية",
 "Copying the data files": "جارٍ نسخ ملفات البيانات",
 "Ready: every cell can run": "جاهز: كل خلية قابلة للتشغيل",
 "The engine could not start": "لم يبدأ المحرّك",
 "Run all cells": "شغّل كل الخلايا",
 "Run turns on when the engine is ready": "زر التشغيل يعمل حين يصبح المحرّك جاهزاً",
 "Run stays off while the engine cannot start": "التشغيل معطّل ما دام المحرّك لا يعمل",
 "Run": "تشغيل",
 "Reset": "استعادة",
 "Ready": "جاهز",
 "Twenty-seven code cells and the notes between them. Each cell keeps its own Run and Reset, and the variables carry from one cell to the next the way they do in Jupyter.": "سبع وعشرون خلية برمجية والملاحظات بينها. لكل خلية زر تشغيل واستعادة خاص بها، والمتغيّرات تنتقل من خلية إلى التالية كما في جوبيتر.",
 "All the code, in order": "كل الكود، بالترتيب",
 "The same code as the cells above, unbroken, so it can be read or copied in one go.": "الكود نفسه الموجود في الخلايا أعلاه، متصلاً، ليُقرأ أو يُنسخ دفعة واحدة.",
 "No output.": "لا مخرجات.",
 "Figure drawn by this cell": "رسم أنتجته هذه الخلية",
 "Run this cell": "شغّل هذه الخلية",
 "Restore this cell to its original text": "أعِد هذه الخلية إلى نصها الأصلي",
 "Every numeric column against every other, as a grid: the brighter the square, the stronger the link.": "كل عمود رقمي مقابل الآخر، في شبكة: كلما زاد سطوع المربع قوي الرابط.",
 "The employees placed in two dimensions, coloured by the three groups k-means found.": "الموظفون موضوعين في بُعدين، ملوّنين بحسب المجموعات الثلاث التي وجدها k-means.",
 "The association rules drawn as a network: what tends to appear together in the same record.": "قواعد الترابط مرسومة كشبكة: ما يميل إلى الظهور معاً في السجل نفسه.",
 "Correlation grid of the numeric columns": "شبكة ارتباط الأعمدة الرقمية",
 "The employees in two dimensions, coloured by the three groups k-means found": "الموظفون في بُعدين، ملوّنين بحسب المجموعات الثلاث التي وجدها k-means",
 "The association rules drawn as a network of conditions": "قواعد الترابط مرسومة كشبكة من الشروط",
 "Every employee, salary against years at the company, with the leavers marked.": "كل موظف، الراتب مقابل سنوات الخدمة، والمغادرون معلَّمون.",
 "Every employee, salary against years at the company, with the leavers marked": "كل موظف، الراتب مقابل سنوات الخدمة، والمغادرون معلَّمون"
};
  var LABELS = {
 "Years since last promotion": "سنوات منذ آخر ترقية",
 "Training gap (offered minus taken)": "فجوة التدريب (المعروض ناقص المأخوذ)",
 "Trainings taken": "الدورات المأخوذة",
 "Trainings offered": "الدورات المعروضة",
 "Distance from home": "المسافة من المنزل",
 "Education level": "مستوى التعليم",
 "Years at the company": "السنوات في الشركة",
 "Self rating": "التقييم الذاتي",
 "Manager rating": "تقييم المدير",
 "Job satisfaction": "الرضا الوظيفي",
 "Relationship satisfaction": "الرضا في العلاقات",
 "Job role: HR executive": "الدور الوظيفي: تنفيذي موارد بشرية",
 "Works overtime": "يعمل إضافياً",
 "Stock option level": "مستوى حقوق الأسهم"
};
  var META = {
 "title": {
  "index": [
   "Employee attrition: who leaves, and why",
   "تسرّب الموظفين: من يغادر، ولماذا"
  ],
  "dashboard": [
   "Dashboard: employee attrition, from the notebook",
   "لوحة العرض: تسرّب الموظفين من الدفتر"
  ]
 },
 "description": {
  "index": [
   "A data mining case study on 1,470 employee records: which employees are likely to leave, and what in their record says so.",
   "دراسة حالة في تنقيب البيانات على 1,470 سجل موظف: من المرجّح أن يغادر، وما الذي يقوله سجله قبل ذلك."
  ],
  "dashboard": [
   "Every chart and table from the attrition notebook on one page: the data, the three models, why people leave, the segments and the limits.",
   "كل رسم وجدول من دفتر التسرّب في صفحة واحدة: البيانات، والنماذج الثلاثة، ولماذا يغادر الناس، والمجموعات، والحدود."
  ]
 }
};
  var originals = new WeakMap();      /* text node -> english */
  var attrOriginals = new WeakMap();  /* element -> {attr: english} */
  var SKIP = { SCRIPT: 1, STYLE: 1, PRE: 1, CODE: 1, TEXTAREA: 1 };
  var ATTRS = ['alt', 'title', 'aria-label', 'data-label', 'placeholder'];

  function key(s) { return s.replace(/\s+/g, ' ').trim(); }

  /* The English of a node is stored the first time it is translated and is the
     only thing ever restored, so the trip back does not depend on what the node
     happens to hold: ar -> en -> ar -> en all end where they should. */
  function swapText(node, ar) {
    var stored = originals.get(node);
    if (stored === undefined) {
      var raw = node.textContent;
      var k0 = key(raw);
      if (!k0 || !/[A-Za-z]/.test(k0) || !AR.hasOwnProperty(k0)) return;
      originals.set(node, raw);
      stored = raw;
    }
    if (!ar) { node.textContent = stored; return; }
    var k = key(stored);
    var lead = stored.match(/^\s*/)[0], trail = stored.match(/\s*$/)[0];
    node.textContent = lead + (AR.hasOwnProperty(k) ? AR[k] : k) + trail;
  }

  function walk(node, ar) {
    if (node.nodeType === 3) { swapText(node, ar); return; }
    if (node.nodeType !== 1) return;
    if (SKIP[node.tagName]) return;
    var store = attrOriginals.get(node) || {};
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!node.hasAttribute(a)) continue;
      if (!store.hasOwnProperty(a)) store[a] = node.getAttribute(a);
      var v = store[a], k = key(v);
      node.setAttribute(a, ar && AR.hasOwnProperty(k) ? AR[k] : v);
    }
    attrOriginals.set(node, store);
    for (var c = node.firstChild; c; c = c.nextSibling) walk(c, ar);
  }

  /* the tree panel writes its own sentences after every input change */
  function translatePath(ar) {
    var list = document.getElementById('out-path');
    if (list) {
      for (var i = 0; i < list.children.length; i++) {
        var li = list.children[i];
        if (!li.hasAttribute('data-en')) li.setAttribute('data-en', li.textContent);
        var en = li.getAttribute('data-en');
        if (!ar) { li.textContent = en; continue; }
        var leaf = en.match(/^Leaf: (\d+) training rows land here, and the tree gives this leaf a ([\d.]+) chance of leaving\.$/);
        if (leaf) {
          li.textContent = 'الورقة: ' + leaf[1] + ' صفاً تدريبياً تصل هنا، وتعطي الشجرة هذه الورقة احتمال ' + leaf[2] + ' للمغادرة.';
          continue;
        }
        var step = en.match(/^(.+?) = (\S+?), (at or below|above) ([\d.]+), go (left|right)$/);
        if (step) {
          var label = LABELS[step[1]] || step[1];
          var dir = step[5] === 'left' ? 'اذهب يساراً' : 'اذهب يميناً';
          var cmp = step[3] === 'above' ? 'أعلى من' : 'عند أو أقل من';
          li.textContent = label + ' = ' + step[2] + '، ' + cmp + ' ' + step[4] + '، ' + dir;
          continue;
        }
        li.textContent = en;
      }
    }
    var out = document.getElementById('out-line');
    if (out) {
      if (!out.hasAttribute('data-en')) out.setAttribute('data-en', out.textContent);
      var oen = out.getAttribute('data-en');
      out.textContent = ar && AR.hasOwnProperty(oen) ? AR[oen] : oen;
    }
  }

  var current = 'en';
  var observer = null;
  var writing = false;

  function walkGuarded(node, ar) {
    writing = true;
    try { walk(node, ar); } finally { writing = false; }
  }

  /* Anything the page adds after the pass (a cell, a table row, a sentence the
     tree panel writes) is translated as it appears, so the page cannot end up
     half in one language. */
  var bodyObserver = null;
  function watchBody() {
    if (!window.MutationObserver || bodyObserver) return;
    bodyObserver = new MutationObserver(function (records) {
      if (writing || current !== 'ar') return;
      var added = [];
      for (var i = 0; i < records.length; i++) {
        var list = records[i].addedNodes;
        for (var j = 0; j < list.length; j++) added.push(list[j]);
      }
      if (!added.length) return;
      writing = true;
      try { for (var k = 0; k < added.length; k++) walk(added[k], true); }
      finally { writing = false; }
    });
    bodyObserver.observe(document.body, { childList: true, subtree: true });
  }

  function observe(ar) {
    var targets = ['out-path', 'out-line', 'gap-readout'].map(function (id) { return document.getElementById(id); });
    if (observer) { observer.disconnect(); observer = null; }
    if (!ar || !window.MutationObserver) return;
    observer = new MutationObserver(function () { translatePath(true); });
    targets.forEach(function (t) {
      if (t) observer.observe(t, { childList: true, characterData: true, subtree: true });
    });
  }

  window.DM_I18N = {
    apply: function (ar) {
      current = ar ? 'ar' : 'en';
      walkGuarded(document.body, ar);
      watchBody();
      if (document.getElementById('score-form') && typeof window.render === 'function') {
        window.render();          /* regenerate the English, then translate it */
        translatePath(ar);
      }
      observe(ar);
      var page = /dashboard/.test(location.pathname) ? 'dashboard' : 'index';
      document.title = ar ? META.title[page][1] : META.title[page][0];
      var d = document.querySelector('meta[name="description"]');
      if (d) d.setAttribute('content', ar ? META.description[page][1] : META.description[page][0]);
    },
    lang: function () { return current; }
  };
})();
