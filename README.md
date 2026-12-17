# Employee attrition: who leaves, and why

Data mining project on an HR dataset. 1,470 employees, 237 of them left.

The notebook runs the whole KDD pipeline: integrating five tables, cleaning, building the features, then KNN, Naive Bayes, a decision tree, K-Means and association rules, and finally what the numbers say about why people leave.

## Files

- `HR_attrition_final.ipynb` - the full pipeline
- `HR_Attrition_Data_Mining_Deck.pptx` - the slides for the discussion
- `HR_merged_Data_raw.csv`, `HR_merged_Data_clean.csv`, `Employee.csv` - the three tables the notebook reads

## Running it

Open the notebook and run all. The first cell installs `mlxtend`.

## The demo app

`app.py` is a small Streamlit page: it rebuilds the same pipeline and lets you score one employee through the fitted tree.

```
pip install -r requirements.txt
streamlit run app.py
```
