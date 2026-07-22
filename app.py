from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import uvicorn
import os
import json
import uuid

from model import credit_model

# Создаем приложение
app = FastAPI(
    title="Credit Helper - Кредитный помощник",
    description="ИИ система оценки кредитоспособности",
    version="1.0.0"
)

# Настройка CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Создаем необходимые директории
os.makedirs("templates", exist_ok=True)
os.makedirs("static", exist_ok=True)
os.makedirs("models", exist_ok=True)
os.makedirs("data", exist_ok=True)

# Настройка шаблонов и статики
templates = Jinja2Templates(directory="templates")
app.mount("/static", StaticFiles(directory="static"), name="static")

# База данных пользователей (временная)
users_db = {}


# Модель данных для регистрации
class UserRegister(BaseModel):
    username: str
    password: str
    email: str


# Модель данных для логина
class UserLogin(BaseModel):
    username: str
    password: str


# Модель данных для запроса
class CreditRequest(BaseModel):
    age: int
    income: float
    loan_amount: float
    loan_term: int
    credit_score: int
    employment_years: float
    num_credit_lines: int
    has_default: int
    dti_ratio: float
    loan_purpose: int


# Модель данных для ответа
class CreditResponse(BaseModel):
    decision: str
    probability: float
    risk_score: float
    rate: Optional[float]
    reason: str
    details: dict


# Загрузка модели при старте
@app.on_event("startup")
async def startup_event():
    print("=" * 60)
    print("🔑 CREDIT HELPER - Запуск приложения")
    print("=" * 60)

    if not credit_model.load():
        print("⚠️ Сохраненная модель не найдена")
        credit_model.train()

    print("✅ Модель готова к работе")
    print("=" * 60)


# ============ РЕГИСТРАЦИЯ ============

@app.post("/api/register")
async def register(data: UserRegister):
    if data.username in users_db:
        return JSONResponse(
            status_code=400,
            content={"success": False, "message": "Пользователь уже существует"}
        )

    users_db[data.username] = {
        "password": data.password,
        "email": data.email,
        "user_id": str(uuid.uuid4())
    }

    return {"success": True, "message": "Регистрация успешна", "user_id": users_db[data.username]["user_id"]}


@app.post("/api/login")
async def login(data: UserLogin):
    if data.username not in users_db:
        return JSONResponse(
            status_code=400,
            content={"success": False, "message": "Пользователь не найден"}
        )

    if users_db[data.username]["password"] != data.password:
        return JSONResponse(
            status_code=400,
            content={"success": False, "message": "Неверный пароль"}
        )

    return {
        "success": True,
        "message": "Вход выполнен",
        "user_id": users_db[data.username]["user_id"]
    }


# ============ ОСНОВНЫЕ ЭНДПОИНТЫ ============

# Главная страница
@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})


# API эндпоинт для предсказания
@app.post("/api/predict", response_model=CreditResponse)
async def predict(data: CreditRequest):
    features = data.dict()
    result = credit_model.predict(features)

    # Подробное объяснение
    details = {
        "income_level": "Высокий" if features['income'] > 50000 else "Средний" if features[
                                                                                      'income'] > 30000 else "Низкий",
        "credit_quality": "Отличный" if features['credit_score'] > 700 else "Хороший" if features[
                                                                                             'credit_score'] > 650 else "Средний" if
        features['credit_score'] > 600 else "Низкий",
        "debt_burden": "Низкая" if features['dti_ratio'] < 0.3 else "Средняя" if features[
                                                                                     'dti_ratio'] < 0.45 else "Высокая",
        "employment_stability": "Стабильный" if features['employment_years'] > 5 else "Нестабильный",
        "risk_factors": []
    }

    if features['credit_score'] < 600:
        details['risk_factors'].append("Низкий кредитный рейтинг")
    if features['dti_ratio'] > 0.45:
        details['risk_factors'].append("Высокая долговая нагрузка")
    if features['loan_amount'] > features['income'] * 0.4:
        details['risk_factors'].append("Сумма кредита превышает 40% дохода")
    if features['has_default'] == 1:
        details['risk_factors'].append("Наличие просрочек в прошлом")

    return CreditResponse(**result, details=details)


# Проверка здоровья
@app.get("/api/health")
async def health():
    return {
        "status": "ok",
        "model_loaded": credit_model.is_trained,
        "message": "Credit Helper is running"
    }


if __name__ == "__main__":
    uvicorn.run(
        "app:app",
        host="127.0.0.1",
        port=8000,
        reload=True,
        log_level="info"
    )