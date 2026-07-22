// ============ СОСТОЯНИЕ ============
let currentStep = 1;
let isLoggedIn = false;
let userId = null;

// ============ АВТОРИЗАЦИЯ ============

// Переключение вкладок
document.getElementById('loginTab').addEventListener('click', function() {
    document.getElementById('loginTab').classList.add('active');
    document.getElementById('registerTab').classList.remove('active');
    document.getElementById('loginForm').style.display = 'flex';
    document.getElementById('registerForm').style.display = 'none';
});

document.getElementById('registerTab').addEventListener('click', function() {
    document.getElementById('registerTab').classList.add('active');
    document.getElementById('loginTab').classList.remove('active');
    document.getElementById('registerForm').style.display = 'flex';
    document.getElementById('loginForm').style.display = 'none';
});

// Регистрация
async function register() {
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    if (!username || !email || !password) {
        alert('Заполните все поля');
        return;
    }
    
    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Регистрация успешна! Теперь войдите.');
            document.getElementById('loginTab').click();
            document.getElementById('loginUsername').value = username;
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert('Ошибка регистрации');
    }
}

// Логин
async function login() {
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!username || !password) {
        alert('Введите логин и пароль');
        return;
    }
    
    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            isLoggedIn = true;
            userId = data.user_id;
            document.getElementById('authSection').style.display = 'none';
            document.getElementById('mainApp').style.display = 'block';
            document.getElementById('navLogout').style.display = 'block';
            document.getElementById('navLogout').addEventListener('click', logout);
            showStep(1);
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert('Ошибка входа');
    }
}

// Выход
function logout() {
    isLoggedIn = false;
    userId = null;
    document.getElementById('authSection').style.display = 'block';
    document.getElementById('mainApp').style.display = 'none';
    document.getElementById('navLogout').style.display = 'none';
    document.getElementById('resultPage').style.display = 'none';
}

// ============ ПОШАГОВАЯ ФОРМА ============

function showStep(step) {
    document.querySelectorAll('.step-content').forEach(el => {
        el.classList.remove('active');
    });
    
    document.querySelector(`.step-content[data-step="${step}"]`).classList.add('active');
    
    document.querySelectorAll('.step-dot').forEach(dot => {
        const dotStep = parseInt(dot.dataset.step);
        dot.classList.remove('active', 'completed');
        if (dotStep === step) {
            dot.classList.add('active');
        } else if (dotStep < step) {
            dot.classList.add('completed');
        }
    });
    
    document.querySelectorAll('.step-line').forEach((line, index) => {
        if (index < step - 1) {
            line.classList.add('completed');
        } else {
            line.classList.remove('completed');
        }
    });
    
    const labels = ['Личная информация', 'Финансовая информация', 'Кредитная информация', 'Детали кредита'];
    document.getElementById('stepLabel').textContent = `Шаг ${step}: ${labels[step - 1]}`;
    
    currentStep = step;
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function nextStep(step) {
    showStep(step + 1);
}

function prevStep(step) {
    showStep(step - 1);
}

// ============ ОТКРЫТИЕ/ЗАКРЫТИЕ РЕЗУЛЬТАТА ============

function openResultPage() {
    document.getElementById('resultPage').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeResult() {
    document.getElementById('resultPage').style.display = 'none';
    document.body.style.overflow = 'auto';
    // Возвращаемся к форме
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

// ============ ОСНОВНАЯ ФУНКЦИЯ ============

async function submitForm() {
    const data = {
        age: parseInt(document.getElementById('age').value),
        income: parseFloat(document.getElementById('income').value),
        loan_amount: parseFloat(document.getElementById('loan_amount').value),
        loan_term: parseInt(document.getElementById('loan_term').value),
        credit_score: parseInt(document.getElementById('credit_score').value),
        employment_years: parseFloat(document.getElementById('employment_years').value),
        num_credit_lines: parseInt(document.getElementById('num_credit_lines').value),
        has_default: parseInt(document.getElementById('has_default').value),
        dti_ratio: parseFloat(document.getElementById('dti_ratio').value),
        loan_purpose: parseInt(document.getElementById('loan_purpose').value)
    };

    if (data.income <= 0 || data.loan_amount <= 0) {
        alert('Пожалуйста, введите корректные значения');
        return;
    }
    
    if (data.credit_score < 300 || data.credit_score > 850) {
        alert('Кредитный рейтинг должен быть от 300 до 850');
        return;
    }

    const btn = document.querySelector('.submit-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Анализ...';
    btn.disabled = true;

    try {
        const response = await fetch('/api/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) throw new Error('Ошибка сервера');
        
        const result = await response.json();
        
        // Открываем страницу результата
        openResultPage();
        
        // Показываем аналитику
        showAnalysis(data);
        
        // Через 3 секунды показываем решение с анимациями
        setTimeout(() => {
            showDecision(result);
        }, 3200);
        
    } catch (error) {
        console.error('Error:', error);
        alert('Произошла ошибка при анализе. Пожалуйста, попробуйте снова.');
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

// ============ АНАЛИТИКА ============

function showAnalysis(data) {
    const container = document.getElementById('analysisContainer');
    container.style.display = 'block';
    
    const items = [
        { id: 'analysisIncome', value: data.income, suffix: '' },
        { id: 'analysisCredit', value: data.credit_score, suffix: '' },
        { id: 'analysisDTI', value: Math.round(data.dti_ratio * 100), suffix: '%' },
        { id: 'analysisEmployment', value: data.employment_years, suffix: ' лет' }
    ];
    
    items.forEach(item => {
        const el = document.getElementById(item.id);
        const bar = document.getElementById(item.id + 'Bar');
        
        let current = 0;
        const target = item.value;
        const duration = 1500;
        const steps = 30;
        const increment = target / steps;
        let count = 0;
        
        const interval = setInterval(() => {
            count++;
            current += increment;
            if (count >= steps) {
                current = target;
                clearInterval(interval);
            }
            el.textContent = Math.round(current) + item.suffix;
        }, duration / steps);
        
        const maxValues = { income: 100000, credit: 850, dti: 100, employment: 40 };
        const key = item.id.replace('analysis', '').toLowerCase();
        const max = maxValues[key] || 100;
        const percent = Math.min((item.value / max) * 100, 100);
        
        setTimeout(() => {
            bar.style.setProperty('--bar-width', percent + '%');
            bar.classList.add('animate');
        }, 100);
    });
}

// ============ РЕШЕНИЕ ============

function showDecision(result) {
    document.getElementById('analysisContainer').style.display = 'none';
    document.getElementById('resultDecisionContainer').style.display = 'block';
    
    const isApproved = result.decision === 'Approved';
    const icon = document.getElementById('resultIcon');
    const decisionText = document.getElementById('resultDecisionText');
    const probabilityNumber = document.getElementById('resultProbabilityNumber');
    const probabilityFill = document.getElementById('probabilityFill');
    const rateText = document.getElementById('resultRateText');
    const reasonText = document.getElementById('resultReasonText');
    const detailsDiv = document.getElementById('resultDetails');
    
    // Иконка
    icon.innerHTML = isApproved ? '✅' : '❌';
    
    // Текст решения (мягкий вариант для отказа)
    if (isApproved) {
        decisionText.textContent = 'Скорее всего, вам одобрят!';
        decisionText.className = 'result-decision-text approved';
    } else {
        decisionText.textContent = 'Скорее всего, вам отказано';
        decisionText.className = 'result-decision-text rejected';
    }
    
    // Процент с плавным ростом
    const targetPercent = result.probability;
    let currentPercent = 0;
    const duration = 2000;
    const steps = 40;
    const increment = targetPercent / steps;
    let count = 0;
    
    probabilityNumber.textContent = '0';
    
    const interval = setInterval(() => {
        count++;
        currentPercent += increment;
        if (count >= steps) {
            currentPercent = targetPercent;
            clearInterval(interval);
        }
        probabilityNumber.textContent = Math.round(currentPercent);
        probabilityFill.style.width = Math.round(currentPercent) + '%';
    }, duration / steps);
    
    // Ставка и причина
    if (result.rate) {
        rateText.textContent = `📊 Процентная ставка: ${result.rate}%`;
    } else {
        rateText.textContent = '';
    }
    
    reasonText.textContent = `📌 ${result.reason}`;
    
    // Детали
    if (result.details) {
        let html = '';
        const d = result.details;
        
        html += `<p><strong>Уровень дохода:</strong> ${d.income_level}</p>`;
        html += `<p><strong>Качество кредита:</strong> ${d.credit_quality}</p>`;
        html += `<p><strong>Долговая нагрузка:</strong> ${d.debt_burden}</p>`;
        html += `<p><strong>Стабильность занятости:</strong> ${d.employment_stability}</p>`;
        
        if (d.risk_factors && d.risk_factors.length > 0) {
            html += `<p><strong>Факторы риска:</strong></p>`;
            d.risk_factors.forEach(factor => {
                html += `<p class="risk-factor">• ${factor}</p>`;
            });
        } else {
            html += `<p class="positive-factor">✅ Значительных факторов риска не обнаружено</p>`;
        }
        
        detailsDiv.innerHTML = html;
    }
}

// Закрытие по Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeResult();
    }
});

// Закрытие по клику на фон
document.getElementById('resultPage').addEventListener('click', function(e) {
    if (e.target === this) {
        closeResult();
    }
});

console.log('🔑 Kredit Helper загружен!');
