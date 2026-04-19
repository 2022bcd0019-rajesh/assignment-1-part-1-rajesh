import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import f1_score, roc_auc_score
import joblib

# Load dataset
df = pd.read_csv("ml/data/churn.csv")

# Basic preprocessing
df["Churn"] = df["Churn"].map({"Yes": 1, "No": 0})

# Select features (simple for now)
X = df[["tenure", "MonthlyCharges"]]
y = df["Churn"]

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# Train model
model = RandomForestClassifier()
model.fit(X_train, y_train)

# Predictions
y_pred = model.predict(X_test)

# Evaluation
print("F1 Score:", f1_score(y_test, y_pred))
print("ROC-AUC:", roc_auc_score(y_test, y_pred))

# Save model
joblib.dump(model, "ml/model/model.pkl")

print("Model saved successfully!")