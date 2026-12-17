# Employee attrition: who leaves, and why

[![Course](https://img.shields.io/badge/course-Data%20Mining-1f6feb?style=flat-square)](#what-the-project-asks)
[![Python](https://img.shields.io/badge/Python-3.10-3776AB?style=flat-square&logo=python&logoColor=white)](#running-it)
[![pandas](https://img.shields.io/badge/pandas-2.x-150458?style=flat-square&logo=pandas&logoColor=white)](#running-it)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-1.x-F7931E?style=flat-square&logo=scikitlearn&logoColor=white)](#running-it)
[![Live site](https://img.shields.io/badge/live%20site-yhmdy4115--ops.github.io-2ea043?style=flat-square)](https://yhmdy4115-ops.github.io/data-mining-hr-attrition/)

**▶ Five-minute walkthrough:** [watch the video](https://drive.google.com/drive/folders/145YBCBlD1pK2S5wXuN_xOcV5xd5KpAUt)

Course project for Data Mining. The question is which employees are likely to leave, and what in their record says so before the notice arrives. We took one company's HR records through the five KDD stages: integration, cleaning, transformation, the models, and the reading of the results. The notebook runs the whole thing on the real files, and it ends with the factors that separate the leavers from the people who stayed.

The repository root holds the work itself: the notebook, the deck, the three data files, and the Streamlit app. The published site lives in `docs/`, which GitHub Pages serves as https://yhmdy4115-ops.github.io/data-mining-hr-attrition/.

## What the project asks

The course asks one question end to end: from a company's raw HR records, which employees are likely to leave, and what in their record says so before the notice arrives. The answer has to come out of the five KDD stages, in order, with the data work shown rather than assumed: integration, cleaning, transformation, the models, and the reading of the results.

The deliverable is the whole chain, not only a model: the notebook that runs it on the real files, the figures it produces, the deck for the discussion, and a site that lets a reader walk the same material without opening Python. Of the 1,470 employees in the master file, 237 left, 16.1%. After cleaning, 1,271 employees are modelled with 37 features, and there the leaver class is 18.6%.

## Contents

- [What the project asks](#what-the-project-asks)
- [The data](#the-data)
- [The pipeline, stage by stage](#the-pipeline-stage-by-stage)
  - [Exploring the data, and what it showed](#exploring-the-data-and-what-it-showed)
  - [The three classifiers](#the-three-classifiers-on-the-same-25-test-set)
  - [The decision tree, and its confusion matrix](#the-decision-tree-and-its-confusion-matrix)
  - [What the tree splits on](#what-the-tree-splits-on)
  - [Attrition by factor, and the chi-square test](#attrition-by-factor-and-the-chi-square-test)
  - [K-means: groups of employees](#k-means-groups-of-employees)
  - [Association rules](#association-rules)
  - [Regression and PCA](#regression-and-pca)
  - [Scoring one employee](#scoring-one-employee)
- [What the analysis concludes](#what-the-analysis-concludes)
- [The team](#the-team)
- [What is in the repository](#what-is-in-the-repository)
- [The site and the dashboard](#the-site-and-the-dashboard)
- [Running it](#running-it)

## The data

Three CSV files ship with the project. The analysis merges two of them.

| file | rows | columns | what it holds |
| --- | --- | --- | --- |
| `Employee.csv` | 1,470 | 23 | the master record, one row per employee, and the label |
| `HR_merged_Data_clean.csv` | 6,709 | 45 | one row per performance review |
| `HR_merged_Data_raw.csv` | 6,843 | 40 | the raw review file, read first to profile the data |

The merge is the first stage. The review file is not one row per person, so the eight rating columns (self rating, manager rating, environment satisfaction, job satisfaction, relationship satisfaction, work life balance, trainings offered, trainings taken) are averaged per employee and rounded to two decimals, then joined to the employee table on `EmployeeID` as a one to one inner join. That leaves 1,276 rows.

Cleaning did five things.

1. Reviews with no usable date were dropped, leaving 6,575 reviews.
2. The label was taken from the employee table, because 186 employees carry two different labels in the review file.
3. The hire date and the review date contradict each other on 1,125 rows, so tenure comes from `YearsAtCompany` and the date columns are not used.
4. Five employees have no self rating in any review, so their rows go.
5. What is left is 1,271 rows and 31 columns: 1,034 employees stayed and 237 left, an attrition rate of 18.6%.

The label is `Attrition`, `Yes` or `No`, mapped to 1 and 0.

Transformation added one feature, `TrainingGap`, which is the trainings offered in the year minus the trainings the employee actually took. Then `EmployeeID`, the two names and `HireDate` came out, and so did gender, ethnicity, state and education field, because a manager cannot act on any of them. The text columns became one 0/1 column per category, with one category left out because the others already tell you its value, which gives 37 features. 190 employees have no review record at all, so they are not in the model.

## The pipeline, stage by stage

### Exploring the data, and what it showed

The review file is reviews, not people: 6,843 rows for 1,280 employees, so the same person appears up to 12 times with the same salary, role and label. It also carries 134 duplicate rows, `Department` spelled 14 different ways before cleaning (3 after), and 921 empty cells.

Salary is the widest column in the table, so it is the one we looked at first.

| | Age | Salary | Years at company | Years since last promotion | Distance from home |
| --- | --- | --- | --- | --- | --- |
| mean | 29.66 | 113,990.70 | 5.22 | 3.93 | 22.38 |
| median | 27 | 73,653 | 5 | 4 | 22 |
| std | 7.81 | 103,067.28 | 3.05 | 2.87 | 12.79 |
| min | 18 | 20,387 | 0 | 0 | 1 |
| max | 50 | 547,204 | 10 | 10 | 45 |

The salary variance is 10,622,863,727.57. The 1.5 times IQR fences sit at -101,822 and 288,744, and 109 employees fall outside them, which is why salary is read with its median next to it and not only with its mean. Age and salary move together: Pearson r is 0.489 with p below 0.001, covariance 393,744.5.

The rest of this stage was the part of the section we had to show rather than assume: Euclidean, Manhattan, Minkowski (p=3), supremum and cosine distance between two employees (1.249, 2.226, 1.093, 1.024 and a cosine similarity of 0.985), a full distance matrix for five of them, min-max against z-score scaling, age split into four bins, and a simple random sample against a stratified one, where the stratified sample keeps the department mix (Technology 0.659, Sales 0.300, Human Resources 0.042 in the population, 0.660 / 0.300 / 0.040 in the sample).

### The three classifiers, on the same 25% test set

The split is 25% of the rows held out, stratified on the label, `random_state=42`. That is 318 test rows, 59 of them leavers. The scaler sits inside a pipeline for KNN so it is fitted on the training rows only. Precision, recall and F1 below are all for the leaver class, the one that matters.

| model | accuracy | precision (left) | recall (left) | F1 (left) |
| --- | --- | --- | --- | --- |
| KNN, k=5 | 0.868 | 0.635 | 0.678 | 0.656 |
| Gaussian Naive Bayes | 0.726 | 0.373 | 0.695 | 0.485 |
| Bernoulli Naive Bayes | 0.890 | 0.800 | 0.542 | 0.646 |

A model that always answers "stayed" scores 0.814 on the same rows (259 of 318) and finds none of the 59 leavers. That is the number the three above have to beat, and it is why accuracy alone is not the measure here. Bernoulli Naive Bayes has the best accuracy and the worst recall of the three: it finds 32 of the 59 leavers and flags only 8 people who stayed. KNN finds 40 and flags 23. Gaussian Naive Bayes finds 41 but flags 69, so two thirds of its leaver calls are wrong.

### The decision tree, and its confusion matrix

The tree is capped at depth 4 and given `class_weight='balanced'`, so the small leaver class counts as much as the large one. That is the model we carried forward, because it can be shown to a manager as a chain of questions.

| | predicted stayed | predicted left |
| --- | --- | --- |
| actually stayed (259) | 216 | 43 |
| actually left (59) | 8 | 51 |

![Decision tree confusion matrix](docs/assets/cm-tree.png)

The tree's confusion matrix on the 25% test set: 51 of the 59 leavers caught, 43 people flagged who stayed.

Accuracy 0.840, precision 0.543, recall 0.864, F1 0.667. It finds 51 of the 59 leavers, 11 more than KNN, and the price is 43 false alarms out of the 259 who stayed. For this problem that trade is the right way round: a missed leaver costs a replacement, a false alarm costs one conversation.

### What the tree splits on

| feature | importance |
| --- | --- |
| YearsSinceLastPromotion | 0.485 |
| TrainingGap | 0.103 |
| OverTime = Yes | 0.096 |
| TrainingOpportunitiesTaken | 0.089 |
| TrainingOpportunitiesWithinYear | 0.063 |
| JobSatisfaction | 0.042 |
| YearsAtCompany | 0.036 |
| DistanceFromHome | 0.030 |
| ManagerRating | 0.030 |
| RelationshipSatisfaction | 0.021 |

![The fitted decision tree](docs/assets/tree.png)

The fitted tree, depth 4: years since the last promotion first, then the training gap we built.

One feature carries almost half the weight. The first question the tree asks is years since the last promotion, and the second branch on that path is the training gap we built, which is the one place where our own feature engineering earned its place in the model.

We also printed the numbers behind the split choice: the entropy of the label is 0.694, and the information gain is 0.0438 for `OverTime`, 0.0271 for `MaritalStatus` and 0.0133 for `BusinessTravel`.

### Attrition by factor, and the chi-square test

Chi-square against the label, on the cleaned table:

| pair | chi2 | df | p |
| --- | --- | --- | --- |
| Department x attrition | 12.349 | 2 | 0.0021 |
| OverTime x attrition | 81.782 | 1 | below 0.001 |

![Attrition by factor](docs/assets/factors.png)

Attrition by the factors a manager can act on: overtime, stock options, tenure.

Department is significant but weak in practice (Human Resources 22.6%, Sales 24.1%, Technology 15.9%). Overtime is the strong one. The same numbers read the way a manager asks for them:

| group | employees | attrition % |
| --- | --- | --- |
| OverTime: No | 899 | 12.2 |
| OverTime: Yes | 372 | 34.1 |
| StockOptionLevel: 0 | 555 | 27.7 |
| StockOptionLevel: 1 | 508 | 11.0 |
| StockOptionLevel: 2 | 138 | 8.7 |
| StockOptionLevel: 3 | 70 | 21.4 |
| Tenure: 0-1 years | 175 | 69.1 |
| Tenure: 2-3 years | 265 | 18.5 |
| Tenure: 4-6 years | 345 | 13.3 |
| Tenure: 7-10 years | 486 | 4.3 |

### K-means: groups of employees

The label is not used here, so the clusters come only from the five numeric columns after z-scaling. Three clusters, and the silhouette is what justifies three: 0.339 at k=3 against 0.321 at k=2, 0.277 at k=4, 0.257 at k=5 and 0.256 at k=6.

| cluster | employees | mean age | mean salary | mean years at company | attrition % |
| --- | --- | --- | --- | --- | --- |
| 0 | 169 | 37.8 | 322,226 | 4.4 | 10.7 |
| 1 | 662 | 24.2 | 65,776 | 3.3 | 29.9 |
| 2 | 440 | 34.8 | 106,551 | 8.4 | 4.8 |

![The three employee clusters](docs/assets/clusters.png)

Three clusters on the five numeric columns after z-scaling: the young, lower paid group leaves at 29.9%, the long serving group at 4.8%.

The clusters are mostly a pay and age split, and the attrition follows it: the young, lower paid group holds 29.9%, the long serving group 4.8%. Nobody is assigned a cluster by the label, so that gap is something the features found on their own.

### Association rules

Every employee became one basket of conditions (works overtime, travels frequently, single, first year, no stock options, left), and apriori ran on those baskets with a minimum support of 0.05. That gave 29 frequent itemsets and 16 rules with `left` on the right hand side. The strongest ones by lift:

| rule | support | confidence | lift |
| --- | --- | --- | --- |
| first year, no stock options -> left | 0.064 | 0.794 | 4.26 |
| overtime, single -> left, no stock options | 0.051 | 0.496 | 4.10 |
| first year -> left, single | 0.055 | 0.400 | 3.97 |
| first year, single -> left | 0.055 | 0.722 | 3.87 |
| first year -> left | 0.095 | 0.691 | 3.71 |
| overtime, single -> left | 0.055 | 0.534 | 2.87 |

![Association rules](docs/assets/rules.png)

The rules with `left` on the right hand side, by lift.

The first rule is the one to quote: an employee in their first year with no stock options left 79.4% of the time, and that combination is 4.26 times more common among leavers than the base rate would suggest. The supports are low, which is honest about how rare that exact combination is.

### Regression and PCA

Salary was left out of the inputs and predicted from the other 36 features on the same 25% split: MAE 37,643, RMSE 51,872, R2 0.767. The five largest coefficients are all negative and all role dummies (Software Engineer -256,192, Data Scientist -255,309, Senior Software Engineer -191,199, Machine Learning Engineer -187,950, Recruiter -165,040), which says the salary column in this file does not line up with role the way a real payroll would.

PCA on the five numeric columns kept two components, which hold 0.470 and 0.229 of the variance, 0.699 together. Plotted with the leavers in orange, the two groups overlap almost completely, so the numeric columns alone do not separate them and the classification has to come from the categorical ones and the engineered feature.

### Scoring one employee

The fitted tree is applied to a single employee described the way HR would describe them (27 years old, 2 years at the company, 1 year since the last promotion, 2 trainings offered and 1 taken, no stock options, job satisfaction 4). The tree says this profile leaves, with a probability of 0.931. The Streamlit app and the site's scoring box both run that same fitted tree.

## What the analysis concludes

Three things hold up across every method we ran.

- The first year is the whole story. 69.1% of employees with a year or less at the company left, against 4.3% of those past seven years, and the association rule with the highest lift is a first year combination.
- Overtime is the clearest warning sign in the record: 34.1% of those working overtime left against 12.2% of those who do not, and the chi-square for it is far stronger than for department.
- Training and promotion are where the model looks. Years since the last promotion is the tree's first question and carries 0.485 of its importance, and the training gap we built is second on that path.

The roles split the same way: sales representatives 47.1% of 70, recruiters 42.9% of 21, data scientists 26.8% of 231, against 6.2% of the 32 managers.

The limits are part of the result, not a footnote.

- These are associations in one company's records, not proof of cause. Nothing here says overtime makes people leave; it says the two arrive together.
- The hire dates disagree with the review dates on 1,125 rows, so tenure comes from the recorded years and the date columns are unused.
- The first year rate of 69.1% is far above anything else in the data, which is suspicious enough that we claim the pattern and not its reason. Some of it may be how a review record gets created for a new hire.
- 190 employees have no review record and are not in the model, and the label itself is contradictory for 186 employees before we fixed it.
- The leaver class is 18.6% of the data, so the models that look best on accuracy are the ones that mostly say "stayed". Recall on the leaver class is the number we would defend in a meeting, and the best of them (the tree, 0.864) still flags 43 people who stayed.
- The 3-cluster solution has a silhouette of 0.339, which is usable but not clean, and StockOptionLevel 3 goes back up to 21.4% on 70 employees, which does not fit a straight line.

## The team

| # | name | student ID | part |
| --- | --- | --- | --- |
| 1 | يوسف هاني ربيع علي | 240100744 | cells 1 to 5 (sections 1 to 4): setup and imports, loading the three files, understanding the data, KDD stage 1 integration |
| 2 | محمود علي محمود بدران | 240100064 | cells 19, 20, 21, 23 and 25 (sections 18 to 21 and 23): the decision tree, plotting it and reading its feature importance, entropy and information gain, association rules with apriori |
| 3 | ابانوب جورج مرقص نعمان | 240100231 | cells 18, 22, 24, 26 and 27 (sections 17, 20, 22 and 24): Bernoulli Naive Bayes, scoring a new employee, K-means, attrition by factor table and chart |
| 4 | يوأنس جرجس ولسن جرجس | 240100244 | cells 12 to 17 (sections 11 to 16): scaling, bins and sampling, PCA, salary regression, KNN and Gaussian Naive Bayes, the model comparison |
| 5 | يوسف حمدي ميخائيل فريد | 240100765 | cells 6 to 11 (sections 5 to 10): KDD stage 2 cleaning, the TrainingGap feature, the feature matrix and the target, salary statistics, correlation and chi-square, distances between employees |

## What is in the repository

- `HR_attrition_final.ipynb` - the whole pipeline in 26 sections, from loading the three files to the limits, with nine charts and every number quoted above.
- `HR_Attrition_Data_Mining_Deck.pptx` - 22 slides for the discussion: the team, the five stages, the models, and what a wrong call costs.
- `app.py` - the Streamlit page. It rebuilds the same pipeline, shows the three models side by side, and scores one employee through the fitted tree, printing the questions the tree asked on the way to its leaf.
- `requirements.txt` - pinned versions of streamlit, pandas, numpy, scikit-learn and mlxtend.
- `docs/index.html` - the case study site, one page in eleven sections.
- `docs/style.css` - the styles for that page.
- `docs/dashboard.html` - the dashboard: the notebook's charts and tables on one screen, in five sections.
- `docs/dashboard.css` - the styles for the dashboard.
- `docs/assets/score.js` - the fitted tree exported as splits and leaf values and evaluated in the browser, so the site can score an employee with no server behind it.
- `docs/assets/*.png` - the charts the site and the dashboard show: salary, the tree, the confusion matrix, attrition by factor, the clusters, the rules, the PCA plot.
- `docs/notebook.html` and `docs/assets/notebook.js` - the notebook page, which runs the same notebook cell by cell in the browser.
- `Employee.csv`, `HR_merged_Data_raw.csv`, `HR_merged_Data_clean.csv` - the three tables the notebook reads.

## The site and the dashboard

Both are served from the `docs/` folder in this repository by GitHub Pages, which publishes that folder at the addresses below.

- Case study: https://yhmdy4115-ops.github.io/data-mining-hr-attrition/
- Dashboard: https://yhmdy4115-ops.github.io/data-mining-hr-attrition/dashboard.html

![The dashboard](docs/assets/dash-salary.png)

The dashboard's salary view: the same figures the notebook produces, at full size.

The case study walks the five stages, shows the three models compared, lets you score an employee in the browser with the exported tree, and lists what the analysis cannot tell you. The dashboard is the same material arranged for reading at a glance, with the charts at full size.

## Running it

The notebook: open `HR_attrition_final.ipynb` in the folder that holds the three CSVs and run all. The first cell installs `mlxtend` if it is missing.

The app:

```
pip install -r requirements.txt
streamlit run app.py
```
