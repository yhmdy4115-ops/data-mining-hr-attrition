"""Employee attrition: a small demo app for the Data Mining project.

It rebuilds the pipeline from the notebook (integration on EmployeeID, cleaning,
37 features, decision tree with max_depth=4) from the three CSV files that sit
next to this script, then scores one employee typed into the form.

Run it from the repository folder with:  streamlit run app.py
"""

from pathlib import Path

import pandas as pd
import streamlit as st
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier

SCORE_COLS = ['SelfRating', 'ManagerRating', 'EnvironmentSatisfaction', 'JobSatisfaction',
              'RelationshipSatisfaction', 'WorkLifeBalance',
              'TrainingOpportunitiesWithinYear', 'TrainingOpportunitiesTaken']

DROP = ['EmployeeID', 'FirstName', 'LastName', 'HireDate', 'Attrition',
        'Gender', 'Ethnicity', 'State', 'EducationField']

TRAVEL = ['No Travel', 'Some Travel', 'Frequent Traveller']
DEPARTMENTS = ['Human Resources', 'Sales', 'Technology']
ROLES = ['Analytics Manager', 'Data Scientist', 'Engineering Manager', 'HR Business Partner',
         'HR Executive', 'HR Manager', 'Machine Learning Engineer', 'Manager', 'Recruiter',
         'Sales Executive', 'Sales Representative', 'Senior Software Engineer',
         'Software Engineer']
MARITAL = ['Divorced', 'Married', 'Single']

# the employee the notebook scores in section 20
DEFAULT_EMPLOYEE = {
    'Age': 27, 'DistanceFromHome': 8, 'Education': 3, 'Salary': 58000,
    'StockOptionLevel': 0, 'YearsAtCompany': 2, 'YearsInMostRecentRole': 1,
    'YearsSinceLastPromotion': 1, 'YearsWithCurrManager': 1,
    'SelfRating': 4, 'ManagerRating': 4, 'EnvironmentSatisfaction': 4,
    'JobSatisfaction': 4, 'RelationshipSatisfaction': 3, 'WorkLifeBalance': 3,
    'TrainingOpportunitiesWithinYear': 2, 'TrainingOpportunitiesTaken': 1,
    'BusinessTravel': 'Some Travel', 'Department': 'Technology',
    'JobRole': 'Software Engineer', 'MaritalStatus': 'Single', 'OverTime': 'No',
}

NUM_LABELS = {
    'Age': 'age',
    'DistanceFromHome': 'distance from home',
    'Education': 'education level',
    'Salary': 'salary',
    'StockOptionLevel': 'stock option level',
    'YearsAtCompany': 'years at company',
    'YearsInMostRecentRole': 'years in most recent role',
    'YearsSinceLastPromotion': 'years since last promotion',
    'YearsWithCurrManager': 'years with current manager',
    'SelfRating': 'self rating',
    'ManagerRating': 'manager rating',
    'EnvironmentSatisfaction': 'environment satisfaction',
    'JobSatisfaction': 'job satisfaction',
    'RelationshipSatisfaction': 'relationship satisfaction',
    'WorkLifeBalance': 'work life balance',
    'TrainingOpportunitiesWithinYear': 'trainings offered per year',
    'TrainingOpportunitiesTaken': 'trainings taken per year',
    'TrainingGap': 'training gap',
}

BASE_LABELS = {'Department': 'department', 'JobRole': 'job role', 'MaritalStatus': 'marital status'}


def data_file(name):
    """Find a data file by name, tolerating a suffix added by a download."""
    path = Path(name)
    if path.exists():
        return path
    matches = sorted(Path('.').glob(Path(name).stem + '*.csv'))
    if not matches:
        raise FileNotFoundError(name + ' is not in this folder')
    return matches[0]


@st.cache_resource(show_spinner='Loading the data and fitting the models...')
def build():
    employee = pd.read_csv(data_file('Employee.csv'), encoding='utf-8-sig')
    employee = employee.rename(columns={'DistanceFromHome (KM)': 'DistanceFromHome'})
    reviews = pd.read_csv(data_file('HR_merged_Data_clean.csv'), encoding='utf-8-sig')
    raw = pd.read_csv(data_file('HR_merged_Data_raw.csv'), encoding='utf-8-sig',
                      dtype=str, keep_default_na=False)

    # KDD stage 1: integration. One row per employee, review scores averaged.
    for col in employee.select_dtypes(include=['object', 'string']).columns:
        employee[col] = employee[col].str.strip()
    reviews['ReviewDate'] = pd.to_datetime(reviews['ReviewDate'], errors='coerce')
    reviews = reviews.dropna(subset=['ReviewDate'])
    scores = reviews.groupby('EmployeeID')[SCORE_COLS].mean().round(2)
    data = employee.merge(scores, on='EmployeeID', how='inner', validate='one_to_one')

    # KDD stage 2: cleaning. The label comes from the employee table.
    data = data.drop(columns=['Attrition']).merge(
        employee[['EmployeeID', 'Attrition']], on='EmployeeID', how='left')
    data = data.dropna().reset_index(drop=True)

    # transformation, features and target
    data['TrainingGap'] = (data['TrainingOpportunitiesWithinYear']
                           - data['TrainingOpportunitiesTaken'])
    y = data['Attrition'].map({'Yes': 1, 'No': 0})
    X = pd.get_dummies(data.drop(columns=DROP), drop_first=True)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.25, random_state=42, stratify=y)

    knn = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))
    knn.fit(X_train, y_train)
    nb = GaussianNB().fit(X_train, y_train)
    tree = DecisionTreeClassifier(max_depth=4, random_state=42,
                                  class_weight='balanced').fit(X_train, y_train)

    comparison = []
    for name, model in [('KNN', knn), ('Gaussian Naive Bayes', nb), ('Decision tree', tree)]:
        report = classification_report(y_test, model.predict(X_test),
                                       output_dict=True, zero_division=0)
        comparison.append({'Model': name,
                           'Accuracy': round(report['accuracy'], 3),
                           'Precision (left)': round(report['1']['precision'], 3),
                           'Recall (left)': round(report['1']['recall'], 3),
                           'F1 (left)': round(report['1']['f1-score'], 3)})

    # how many training employees sit in each leaf, in plain counts
    leaves = pd.DataFrame({'leaf': tree.apply(X_train), 'left': y_train.values})
    leaf_stats = leaves.groupby('leaf')['left'].agg(['size', 'sum'])

    return {
        'data': data,
        'columns': list(X.columns),
        'tree': tree,
        'comparison': comparison,
        'leaf_stats': leaf_stats,
        'test_rows': len(X_test),
        'leavers_test': int(y_test.sum()),
        'leavers_found': int(((tree.predict(X_test) == 1) & (y_test == 1)).sum()),
        'employees': len(employee),
        'employee_leavers': int((employee['Attrition'] == 'Yes').sum()),
        'reviews': len(raw),
        'review_employees': int(raw['EmployeeID'].nunique()),
    }


def threshold_text(value):
    if abs(value) >= 10000:
        return f'{int(value):,}'
    if abs(value - round(value)) < 0.001:
        return f'{int(round(value))}'
    return f'{value:.1f}'


def step_text(name, threshold, went_left):
    """One branch of the tree, in words."""
    if name in NUM_LABELS:
        where = 'is at or below' if went_left else 'is above'
        return f'{NUM_LABELS[name]} {where} {threshold_text(threshold)}'
    base, category = name.split('_', 1)
    if base == 'OverTime':
        return 'works overtime' if not went_left else 'does not work overtime'
    label = BASE_LABELS.get(base, base.lower())
    if went_left:
        return f'{label} is not {category}'
    return f'{label} is {category}'


def explain(tree, row):
    """The questions the tree asked, in order, and the leaf it ended in."""
    nodes = tree.tree_
    values = row.iloc[0].to_numpy()
    node = 0
    steps = []
    while nodes.children_left[node] != nodes.children_right[node]:
        feature = nodes.feature[node]
        threshold = nodes.threshold[node]
        went_left = values[feature] <= threshold
        steps.append(step_text(tree.feature_names_in_[feature], threshold, went_left))
        node = nodes.children_left[node] if went_left else nodes.children_right[node]
    return steps, node


def score(employee_values, built):
    new = pd.DataFrame([employee_values])
    new['TrainingGap'] = (new['TrainingOpportunitiesWithinYear']
                          - new['TrainingOpportunitiesTaken'])
    row = pd.get_dummies(new).reindex(columns=built['columns'], fill_value=0)
    tree = built['tree']
    prediction = int(tree.predict(row)[0])
    probability = float(tree.predict_proba(row)[0, 1])
    steps, leaf = explain(tree, row)
    return prediction, probability, steps, leaf


st.set_page_config(page_title='Employee attrition', layout='centered',
                   initial_sidebar_state='collapsed')

# keep the page quiet: no toolbar, menu or footer
st.markdown('<style>[data-testid="stToolbar"], [data-testid="stDecoration"], #MainMenu, '
            'footer {display: none;}</style>', unsafe_allow_html=True)

built = build()
data = built['data']

st.title('Employee attrition: who leaves, and why')
st.write(
    'People leave, and HR usually finds out when the notice arrives. A leaver costs '
    'hiring and training time, so the question this project asks is which employees are '
    'likely to leave, and what makes them leave. The data is one company\'s HR records: '
    f'{built["reviews"]:,} performance reviews covering {built["review_employees"]:,} '
    'employees, plus one master row per employee.'
)

left_share = built['employee_leavers'] / built['employees']
col1, col2, col3 = st.columns(3)
col1.metric('Employees', f'{built["employees"]:,}')
col2.metric('Left', f'{built["employee_leavers"]:,}')
col3.metric('Share who left', f'{left_share:.1%}')

st.write(
    f'{len(data):,} of those employees have a review record, and those rows are what the '
    f'model is trained on ({int((data["Attrition"] == "Yes").sum()):,} leavers there, '
    f'{(data["Attrition"] == "Yes").mean():.1%}). Each row carries {len(built["columns"])} '
    'features built from what HR knows before someone leaves.'
)

st.subheader('The models, on the same 25% test set')
st.dataframe(pd.DataFrame(built['comparison']).set_index('Model'), width='stretch')
st.caption(
    f'The decision tree is the model used below: it finds {built["leavers_found"]} of the '
    f'{built["leavers_test"]} leavers in the {built["test_rows"]} test rows, more than the '
    'other two, and its questions can be read out loud.'
)

st.divider()

st.subheader('Score one employee')
st.write('Change the fields and press the button. The app fills the same 37 features and '
         'sends the row through the fitted tree.')

with st.form('employee'):
    c1, c2, c3 = st.columns(3)
    with c1:
        age = st.number_input('Age', min_value=18, max_value=60,
                              value=DEFAULT_EMPLOYEE['Age'], step=1)
        distance = st.number_input('Distance from home (km)', min_value=0, max_value=60,
                                   value=DEFAULT_EMPLOYEE['DistanceFromHome'], step=1)
        education = st.selectbox('Education level', [1, 2, 3, 4, 5],
                                 index=DEFAULT_EMPLOYEE['Education'] - 1)
        salary = st.number_input('Salary', min_value=10000, max_value=600000,
                                 value=DEFAULT_EMPLOYEE['Salary'], step=1000)
        stock = st.selectbox('Stock option level', [0, 1, 2, 3],
                             index=DEFAULT_EMPLOYEE['StockOptionLevel'])
        years_company = st.number_input('Years at company', min_value=0, max_value=40,
                                        value=DEFAULT_EMPLOYEE['YearsAtCompany'], step=1)
        years_role = st.number_input('Years in most recent role', min_value=0, max_value=40,
                                     value=DEFAULT_EMPLOYEE['YearsInMostRecentRole'], step=1)
        years_promotion = st.number_input('Years since last promotion', min_value=0,
                                          max_value=40,
                                          value=DEFAULT_EMPLOYEE['YearsSinceLastPromotion'],
                                          step=1)
    with c2:
        years_manager = st.number_input('Years with current manager', min_value=0,
                                        max_value=40,
                                        value=DEFAULT_EMPLOYEE['YearsWithCurrManager'], step=1)
        self_rating = st.selectbox('Self rating', [1, 2, 3, 4, 5],
                                   index=DEFAULT_EMPLOYEE['SelfRating'] - 1)
        manager_rating = st.selectbox('Manager rating', [1, 2, 3, 4, 5],
                                      index=DEFAULT_EMPLOYEE['ManagerRating'] - 1)
        environment = st.selectbox('Environment satisfaction', [1, 2, 3, 4, 5],
                                   index=DEFAULT_EMPLOYEE['EnvironmentSatisfaction'] - 1)
        job_satisfaction = st.selectbox('Job satisfaction', [1, 2, 3, 4, 5],
                                        index=DEFAULT_EMPLOYEE['JobSatisfaction'] - 1)
        relationship = st.selectbox('Relationship satisfaction', [1, 2, 3, 4, 5],
                                    index=DEFAULT_EMPLOYEE['RelationshipSatisfaction'] - 1)
        work_life = st.selectbox('Work life balance', [1, 2, 3, 4, 5],
                                 index=DEFAULT_EMPLOYEE['WorkLifeBalance'] - 1)
        trainings_offered = st.number_input('Trainings offered per year', min_value=0,
                                            max_value=6,
                                            value=DEFAULT_EMPLOYEE['TrainingOpportunitiesWithinYear'],
                                            step=1)
        trainings_taken = st.number_input('Trainings taken per year', min_value=0,
                                          max_value=6,
                                          value=DEFAULT_EMPLOYEE['TrainingOpportunitiesTaken'],
                                          step=1)
    with c3:
        travel = st.selectbox('Business travel', TRAVEL, index=TRAVEL.index(
            DEFAULT_EMPLOYEE['BusinessTravel']))
        department = st.selectbox('Department', DEPARTMENTS, index=DEPARTMENTS.index(
            DEFAULT_EMPLOYEE['Department']))
        role = st.selectbox('Job role', ROLES, index=ROLES.index(DEFAULT_EMPLOYEE['JobRole']))
        marital = st.selectbox('Marital status', MARITAL, index=MARITAL.index(
            DEFAULT_EMPLOYEE['MaritalStatus']))
        overtime = st.selectbox('OverTime', ['No', 'Yes'],
                                index=['No', 'Yes'].index(DEFAULT_EMPLOYEE['OverTime']))

    submitted = st.form_submit_button('Score employee')

if submitted:
    values = {
        'Age': age, 'DistanceFromHome': distance, 'Education': education, 'Salary': salary,
        'StockOptionLevel': stock, 'YearsAtCompany': years_company,
        'YearsInMostRecentRole': years_role, 'YearsSinceLastPromotion': years_promotion,
        'YearsWithCurrManager': years_manager, 'SelfRating': self_rating,
        'ManagerRating': manager_rating, 'EnvironmentSatisfaction': environment,
        'JobSatisfaction': job_satisfaction, 'RelationshipSatisfaction': relationship,
        'WorkLifeBalance': work_life,
        'TrainingOpportunitiesWithinYear': trainings_offered,
        'TrainingOpportunitiesTaken': trainings_taken,
        'BusinessTravel': travel, 'Department': department, 'JobRole': role,
        'MaritalStatus': marital, 'OverTime': overtime,
    }
    prediction, probability, steps, leaf = score(values, built)

    r1, r2 = st.columns(2)
    r1.metric('Prediction', 'Leaves' if prediction == 1 else 'Stays')
    r2.metric('Probability of leaving', f'{probability:.3f}')

    path = ', then '.join(steps)
    leaf_row = built['leaf_stats'].loc[leaf]
    leaf_size = int(leaf_row['size'])
    leaf_leavers = int(leaf_row['sum'])
    leaf_share = leaf_leavers / leaf_size if leaf_size else 0.0

    st.write(
        f'The tree asks: {path}. That path ends in a leaf holding {leaf_size} employees '
        f'from the training data, {leaf_leavers} of whom left '
        f'({leaf_share:.0%}), so it reads this profile as '
        f'{"leaving" if prediction == 1 else "staying"}.'
    )
    st.caption(f'Training gap for this employee (trainings offered minus taken): '
               f'{trainings_offered - trainings_taken}. The probability is the weighted share '
               'of leavers in that leaf.')

st.divider()
st.caption('Course project, Data Mining. These are associations in one company\'s records, '
           'not proof of cause.')
