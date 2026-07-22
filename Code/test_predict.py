from model import calculate_pdn, credit_model

DEFAULT = {
    "age": 35,
    "income": 55000,
    "loan_amount": 15000,
    "loan_term": 36,
    "credit_score": 720,
    "employment_years": 7,
    "num_credit_lines": 2,
    "has_default": 0,
    "loan_purpose": 0,
}

pdn = calculate_pdn(DEFAULT["income"], DEFAULT["loan_amount"], DEFAULT["loan_term"])
print("PDN:", pdn)

features = {**DEFAULT, "dti_ratio": round(pdn["pdn"] / 100, 3)}
if not credit_model.load():
    credit_model.train()

ml = credit_model.predict(features)
print("ML decision:", ml["decision"], "prob:", ml["probability"])

# Simulate app.py merge
if not pdn["approved"]:
    decision = "Rejected"
elif ml["decision"] == "Rejected":
    decision = "Rejected"
else:
    decision = "Approved"

print("FINAL decision:", decision)
