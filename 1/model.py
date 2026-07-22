import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import RobustScaler
import joblib
import os


def calculate_pdn(income: float, loan_amount: float, loan_term: int) -> dict:
    """
    Расчёт ПДН (платёж / доход × 100).
    income — годовой доход; loan_term — срок в месяцах.
    Одобрение при ПДН <= 50%.
    """
    monthly_income = income / 12
    monthly_payment = loan_amount / loan_term if loan_term > 0 else loan_amount

    if monthly_income <= 0:
        pdn = 100.0
    else:
        pdn = round((monthly_payment / monthly_income) * 100, 1)

    approved = pdn <= 50
    recommendation = (
        "Нагрузка в норме."
        if approved
        else "Высокий риск отказа! Попробуйте увеличить срок кредита."
    )

    return {
        "monthly_payment": round(monthly_payment, 2),
        "monthly_income": round(monthly_income, 2),
        "pdn": pdn,
        "approved": approved,
        "recommendation": recommendation,
    }


class CreditModel:
    def __init__(self):
        self.model = None
        self.scaler = None
        self.feature_cols = [
            'age', 'income', 'loan_amount', 'loan_term', 'credit_score',
            'employment_years', 'num_credit_lines', 'has_default',
            'dti_ratio', 'loan_purpose'
        ]
        self.threshold = 0.3
        self.is_trained = False

    def generate_data(self, n=5000):
        """Генерация синтетических данных для обучения"""
        np.random.seed(42)
        data = {}

        # Возраст
        data['age'] = np.random.normal(38, 12, n).clip(18, 70).astype(int)

        # Доход (логарифмическое распределение)
        data['income'] = np.exp(np.random.normal(10.8, 0.7, n)).clip(15000, 250000).astype(int)

        # Сумма кредита
        data['loan_amount'] = np.random.gamma(2, 8000, n).clip(1000, 100000).astype(int)

        # Срок кредита
        data['loan_term'] = np.random.choice([12, 24, 36, 48, 60, 72], n, p=[0.15, 0.25, 0.30, 0.15, 0.10, 0.05])

        # Кредитный рейтинг
        credit_scores = np.random.normal(680, 80, n).clip(300, 850).astype(int)
        data['credit_score'] = credit_scores

        # Стаж работы
        data['employment_years'] = np.random.exponential(8, n).clip(0, 45).round(1)

        # Количество кредитов
        data['num_credit_lines'] = np.random.poisson(2.5, n).clip(0, 10).astype(int)

        # Наличие просрочек
        data['has_default'] = np.random.binomial(1, 0.15, n)

        # Отношение долга к доходу (DTI)
        data['dti_ratio'] = np.random.uniform(0.05, 0.60, n).round(3)

        # Цель кредита
        data['loan_purpose'] = np.random.choice([0, 1, 2, 3], n, p=[0.3, 0.25, 0.25, 0.2])

        # Целевая переменная (вероятность дефолта)
        log_odds = (
                -0.03 * (data['age'] - 35) +
                0.00002 * data['income'] +
                -0.000015 * data['loan_amount'] +
                -0.02 * data['loan_term'] +
                0.015 * data['credit_score'] +
                0.05 * data['employment_years'] +
                -0.15 * data['num_credit_lines'] +
                -0.5 * (1 - data['has_default']) +
                -3 * data['dti_ratio'] +
                0.1 * data['loan_purpose']
        )

        prob_default = 1 / (1 + np.exp(-log_odds))
        prob_default = np.clip(prob_default + np.random.normal(0, 0.05, n), 0.01, 0.99)
        data['default'] = (np.random.random(n) < prob_default).astype(int)

        df = pd.DataFrame(data)
        return df

    def train(self):
        """Обучение модели"""
        print("🔄 Генерация данных для обучения...")
        df = self.generate_data(5000)
        X = df[self.feature_cols]
        y = df['default']

        print("🔄 Масштабирование признаков...")
        self.scaler = RobustScaler()
        X_scaled = self.scaler.fit_transform(X)

        print("🔄 Обучение модели Random Forest...")
        self.model = RandomForestClassifier(
            n_estimators=200,
            max_depth=12,
            min_samples_split=20,
            class_weight='balanced',
            random_state=42,
            n_jobs=-1
        )
        self.model.fit(X_scaled, y)
        self.is_trained = True

        # Сохраняем модель
        os.makedirs('models', exist_ok=True)
        joblib.dump(self.model, 'models/credit_model.pkl')
        joblib.dump(self.scaler, 'models/scaler.pkl')

        print(f"✅ Модель обучена на {len(df)} примерах")
        print(f"📊 Точность: {self.model.score(X_scaled, y) * 100:.1f}%")
        return self

    def load(self):
        """Загрузка сохраненной модели"""
        if os.path.exists('models/credit_model.pkl'):
            print("🔄 Загрузка сохраненной модели...")
            self.model = joblib.load('models/credit_model.pkl')
            self.scaler = joblib.load('models/scaler.pkl')
            self.is_trained = True
            print("✅ Модель загружена")
            return True
        return False

    def predict(self, features):
        """Предсказание для одного клиента"""
        if not self.is_trained:
            if not self.load():
                self.train()

        # Проверка наличия всех признаков
        for col in self.feature_cols:
            if col not in features:
                raise ValueError(f"Отсутствует признак: {col}")

        # Подготовка данных
        feature_values = [[features[col] for col in self.feature_cols]]
        feature_scaled = self.scaler.transform(feature_values)

        # Предсказание вероятности дефолта
        prob_default = self.model.predict_proba(feature_scaled)[0][1]
        prob_approval = (1 - prob_default) * 100

        # Принятие решения
        if prob_default < self.threshold:
            decision = "Approved"
            risk_score = prob_default / self.threshold * 100
            base_rate = 7.0
            rate = round(base_rate + risk_score * 0.15, 1)
            rate = min(rate, 29.9)
            reason = self._get_approval_reason(features)
        else:
            decision = "Rejected"
            rate = None
            reason = self._get_rejection_reason(features)

        return {
            'decision': decision,
            'probability': round(prob_approval, 1),
            'risk_score': round(prob_default * 100, 1),
            'rate': rate,
            'reason': reason
        }

    def _get_approval_reason(self, features):
        """Генерация причины одобрения"""
        reasons = []
        if features['credit_score'] > 700:
            reasons.append("отличный кредитный рейтинг")
        elif features['credit_score'] > 650:
            reasons.append("хороший кредитный рейтинг")

        if features['income'] > 50000:
            reasons.append("стабильный высокий доход")
        elif features['income'] > 30000:
            reasons.append("достаточный доход")

        if features['dti_ratio'] < 0.3:
            reasons.append("низкая долговая нагрузка")

        if features['employment_years'] > 5:
            reasons.append("длительный стаж работы")

        return " и ".join(reasons) if reasons else "хорошие финансовые показатели"

    def _get_rejection_reason(self, features):
        """Генерация причины отказа"""
        reasons = []
        if features['credit_score'] < 600:
            reasons.append("низкий кредитный рейтинг")
        elif features['credit_score'] < 650:
            reasons.append("средний кредитный рейтинг")

        if features['income'] < 25000:
            reasons.append("недостаточный доход")

        if features['dti_ratio'] > 0.45:
            reasons.append("высокая долговая нагрузка")

        if features['loan_amount'] > features['income'] * 0.4:
            reasons.append("сумма кредита превышает 40% дохода")

        if features['num_credit_lines'] > 5:
            reasons.append("много активных кредитов")

        if features['has_default'] == 1:
            reasons.append("наличие просрочек в прошлом")

        return " и ".join(reasons) if reasons else "высокий риск дефолта"


# Глобальный экземпляр модели
credit_model = CreditModel()