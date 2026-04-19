import sys
import json
import joblib

model = joblib.load("ml/model/model.pkl")

try:
    # Read input from stdin instead of argv
    raw_input = sys.stdin.read()
    data = json.loads(raw_input)
except Exception as e:
    print("Invalid input, using default")
    data = {"tenure": 12, "MonthlyCharges": 70}

tenure = data.get("tenure", 12)
monthly = data.get("MonthlyCharges", 70)

features = [[tenure, monthly]]

prediction = model.predict(features)

print(int(prediction[0]))