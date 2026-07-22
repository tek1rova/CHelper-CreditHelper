/* Reset */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', 'Space Grotesk', sans-serif;
    background-color: #DEF509;
    color: #151515;
    min-height: 100vh;
    overflow-x: hidden;
}

/* Container */
.main-container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 20px;
}

/* ============ ЛОГОТИП ============ */
.logo-wrapper {
    position: relative;
    display: inline-block;
}

.logo-text-main {
    font-family: 'Space Grotesk', 'Gilroy', sans-serif;
    font-weight: 800;
    font-size: 36px;
    color: #151515;
    letter-spacing: 2px;
    position: relative;
    z-index: 2;
    text-shadow:
        0 0 4px rgba(26, 46, 255, 0.2),
        0 0 8px rgba(26, 46, 255, 0.1);
}

/* Обводка вокруг букв */
.logo-text-main::before {
    content: 'Credit Helper';
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    color: transparent;
    -webkit-text-stroke: 2px rgba(26, 46, 255, 0.4);
    text-stroke: 2px rgba(26, 46, 255, 0.4);
    filter: blur(0.5px);
}

/* Свечение */
.logo-glow {
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    z-index: 1;
    background: transparent;
    filter: blur(6px);
    opacity: 0.15;
    border-radius: 4px;
    box-shadow:
        0 0 15px rgba(26, 46, 255, 0.15),
        inset 0 0 15px rgba(26, 46, 255, 0.1);
    pointer-events: none;
}

/* Градиент внутри букв (легкий объем) */
.logo-text-main::after {
    content: 'Credit Helper';
    position: absolute;
    top: 1px;
    left: 0;
    z-index: -2;
    color: transparent;
    background: linear-gradient(180deg, rgba(21,21,21,0.95), rgba(21,21,21,0.85));
    -webkit-background-clip: text;
    background-clip: text;
    opacity: 0.3;
}

/* ============ HEADER ============ */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 0;
    border-bottom: 3px solid #151515;
    margin-bottom: 30px;
    flex-wrap: wrap;
    gap: 15px;
}

.nav {
    display: flex;
    gap: 30px;
    flex-wrap: wrap;
}

.nav-link {
    color: #151515;
    text-decoration: none;
    font-weight: 500;
    font-size: 16px;
    padding: 8px 0;
    border-bottom: 3px solid transparent;
    transition: border-color 0.3s ease;
    cursor: pointer;
}

.nav-link:hover,
.nav-link.active {
    border-bottom-color: #151515;
}

.nav-link.active {
    font-weight: 700;
}

/* ============ AUTH ============ */
.auth-section {
    background: #FFFFFF;
    border-radius: 16px;
    padding: 40px;
    margin: 30px 0;
    border: 3px solid #151515;
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
}

.auth-container {
    max-width: 400px;
    margin: 0 auto;
}

.auth-tabs {
    display: flex;
    gap: 0;
    margin-bottom: 30px;
    border-radius: 12px;
    overflow: hidden;
    border: 2px solid #151515;
}

.auth-tab {
    flex: 1;
    padding: 14px;
    background: #F5F5F5;
    border: none;
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 700;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    color: #151515;
}

.auth-tab.active {
    background: #151515;
    color: #DEF509;
}

.auth-tab:hover:not(.active) {
    background: #E5E5E5;
}

.auth-form {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

/* ============ HERO ============ */
.hero {
    text-align: center;
    padding: 30px 0;
}

.hero-title {
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800;
    font-size: 48px;
    color: #151515;
    letter-spacing: -2px;
    margin-bottom: 10px;
}

.hero-subtitle {
    font-size: 18px;
    font-weight: 400;
    color: #151515;
    opacity: 0.7;
}

/* ============ FORM ============ */
.form-section {
    background: #FFFFFF;
    border-radius: 16px;
    padding: 40px;
    margin: 20px 0;
    border: 3px solid #151515;
    min-height: 500px;
}

.step-progress {
    margin-bottom: 30px;
}

.step-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0;
    margin-bottom: 10px;
}

.step-dot {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #E5E5E5;
    border: 3px solid #151515;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 16px;
    color: #151515;
    transition: all 0.5s ease;
    cursor: pointer;
    position: relative;
}

.step-dot.active {
    background: #151515;
    color: #DEF509;
    transform: scale(1.1);
}

.step-dot.completed {
    background: #DEF509;
    color: #151515;
}

.step-line {
    width: 60px;
    height: 3px;
    background: #E5E5E5;
    transition: background 0.5s ease;
}

.step-line.completed {
    background: #DEF509;
}

.step-label {
    text-align: center;
    font-weight: 700;
    font-size: 18px;
    color: #151515;
    transition: all 0.3s ease;
}

.step-content {
    display: none;
    animation: fadeSlideIn 0.5s ease;
}

.step-content.active {
    display: block;
}

@keyframes fadeSlideIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.step-card {
    max-width: 700px;
    margin: 0 auto;
}

.step-icon {
    font-size: 48px;
    text-align: center;
    margin-bottom: 10px;
}

.step-title {
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800;
    font-size: 28px;
    text-align: center;
    color: #151515;
}

.step-desc {
    text-align: center;
    color: #151515;
    opacity: 0.7;
    margin-bottom: 25px;
}

.form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 20px;
}

.form-field {
    display: flex;
    flex-direction: column;
}

.form-label {
    font-weight: 700;
    font-size: 14px;
    color: #151515;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.form-label i {
    width: 18px;
    opacity: 0.6;
}

.form-input {
    padding: 14px 16px;
    background: #F5F5F5;
    border: 2px solid #151515;
    border-radius: 12px;
    font-family: 'Inter', sans-serif;
    font-size: 16px;
    font-weight: 500;
    color: #151515;
    width: 100%;
    transition: border-color 0.3s ease;
}

.form-input:focus {
    outline: none;
    background: #FFFFFF;
    border-color: #1A2EFF;
}

.input-hint {
    font-size: 12px;
    opacity: 0.5;
    margin-top: 4px;
    color: #151515;
}

.step-actions {
    display: flex;
    gap: 15px;
    justify-content: center;
    margin-top: 20px;
}

.step-next,
.step-prev,
.submit-btn {
    padding: 14px 32px;
    border: 3px solid #151515;
    border-radius: 12px;
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 700;
    font-size: 18px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 10px;
    transition: all 0.3s ease;
}

.step-next {
    background: #151515;
    color: #DEF509;
}

.step-next:hover {
    transform: translateX(4px);
}

.step-prev {
    background: transparent;
    color: #151515;
}

.step-prev:hover {
    transform: translateX(-4px);
}

.submit-btn {
    background: #DEF509;
    color: #151515;
    border-color: #151515;
    font-size: 20px;
}

.submit-btn:hover {
    transform: scale(1.02);
}

.submit-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
}

/* ============ RESULT PAGE ============ */
.result-page {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.85);
    backdrop-filter: blur(10px);
    z-index: 9999;
    justify-content: center;
    align-items: center;
    padding: 20px;
    animation: fadeIn 0.6s ease;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

.result-page-content {
    background: #FFFFFF;
    border-radius: 24px;
    padding: 40px;
    max-width: 800px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;
    animation: slideUpResult 0.6s ease;
}

@keyframes slideUpResult {
    from {
        opacity: 0;
        transform: translateY(40px) scale(0.95);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.result-close {
    position: absolute;
    top: 15px;
    right: 20px;
    background: none;
    border: none;
    font-size: 28px;
    cursor: pointer;
    color: #151515;
    opacity: 0.5;
    transition: opacity 0.3s ease;
}

.result-close:hover {
    opacity: 1;
}

.result-page-title {
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800;
    font-size: 32px;
    text-align: center;
    margin-bottom: 30px;
    color: #151515;
}

/* ============ ANALYSIS ============ */
.analysis-container {
    padding: 20px;
    margin-bottom: 20px;
}

.analysis-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 30px;
}

.analysis-item {
    background: #F5F5F5;
    padding: 20px;
    border-radius: 12px;
    border: 2px solid #151515;
    animation: fadeSlideIn 0.5s ease;
}

.analysis-label {
    font-weight: 600;
    font-size: 14px;
    opacity: 0.7;
    display: block;
    margin-bottom: 5px;
}

.analysis-value {
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800;
    font-size: 28px;
    display: block;
    margin-bottom: 8px;
    animation: numberGrow 1.5s ease forwards;
}

@keyframes numberGrow {
    from { opacity: 0; transform: scale(0.5); }
    to { opacity: 1; transform: scale(1); }
}

.analysis-bar {
    height: 6px;
    background: #E5E5E5;
    border-radius: 3px;
    overflow: hidden;
    position: relative;
}

.analysis-bar::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    background: #DEF509;
    border-radius: 3px;
    width: 0%;
    transition: width 1.5s ease;
}

.analysis-bar.animate::after {
    width: var(--bar-width);
}

/* ============ LOADER ============ */
.analysis-loader {
    text-align: center;
}

.loader-bar {
    width: 100%;
    height: 4px;
    background: #E5E5E5;
    border-radius: 2px;
    overflow: hidden;
    margin-bottom: 10px;
}

.loader-bar::after {
    content: '';
    display: block;
    height: 100%;
    background: #151515;
    border-radius: 2px;
    animation: loadingProgress 3s ease forwards;
}

@keyframes loadingProgress {
    0% { width: 0%; }
    100% { width: 100%; }
}

.loader-text {
    font-size: 14px;
    opacity: 0.6;
    animation: pulse 1.5s ease infinite;
}

@keyframes pulse {
    0%, 100% { opacity: 0.6; }
    50% { opacity: 1; }
}

/* ============ RESULT DECISION ============ */
.result-decision-container {
    margin-top: 10px;
}

.result-decision-card {
    background: #151515;
    border-radius: 16px;
    padding: 35px;
    color: #FFFFFF;
    text-align: center;
    animation: cardPulse 0.8s ease;
}

@keyframes cardPulse {
    0% { transform: scale(0.8); opacity: 0; }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); opacity: 1; }
}

.result-decision-icon {
    font-size: 72px;
    margin-bottom: 10px;
    animation: bounceIcon 1s ease;
}

@keyframes bounceIcon {
    0% { transform: scale(0) rotate(-20deg); }
    50% { transform: scale(1.3) rotate(5deg); }
    70% { transform: scale(0.9); }
    100% { transform: scale(1) rotate(0); }
}

.result-decision-text {
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800;
    font-size: 32px;
    margin-bottom: 15px;
}

.result-decision-text.approved {
    color: #DEF509;
}

.result-decision-text.rejected {
    color: #FF6B6B;
}

/* ============ ПРОЦЕНТ С АНИМАЦИЕЙ РОСТА ============ */
.result-probability-container {
    margin: 20px 0;
    padding: 20px;
    background: rgba(255,255,255,0.05);
    border-radius: 12px;
}

.result-probability-label {
    font-size: 14px;
    opacity: 0.6;
    display: block;
    margin-bottom: 8px;
}

.result-probability-number {
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800;
    font-size: 52px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
    margin-bottom: 12px;
}

.result-probability-number span {
    display: inline-block;
}

#resultProbabilityNumber {
    min-width: 80px;
    text-align: center;
}

.result-probability-bar {
    height: 8px;
    background: rgba(255,255,255,0.15);
    border-radius: 4px;
    overflow: hidden;
}

.result-probability-fill {
    height: 100%;
    background: linear-gradient(90deg, #DEF509, #A8C800);
    border-radius: 4px;
    width: 0%;
    transition: width 2s ease;
}

/* ============ ОСТАЛЬНЫЕ ЭЛЕМЕНТЫ ============ */
.result-rate {
    font-size: 20px;
    opacity: 0.8;
    margin-bottom: 8px;
}

.result-reason {
    font-size: 16px;
    opacity: 0.7;
    margin-bottom: 20px;
}

.result-details {
    text-align: left;
    border-top: 1px solid rgba(255,255,255,0.1);
    padding-top: 15px;
}

.result-details h4 {
    font-size: 14px;
    opacity: 0.6;
    margin-bottom: 10px;
}

.result-details p {
    font-size: 14px;
    opacity: 0.8;
    margin: 4px 0;
}

.result-details .risk-factor {
    color: #FF6B6B;
}

.result-details .positive-factor {
    color: #DEF509;
}

/* ============ FOOTER ============ */
.footer {
    margin-top: 40px;
    padding: 20px 0;
    border-top: 3px solid #151515;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
}

.footer p {
    font-size: 14px;
    opacity: 0.6;
    color: #151515;
}

.footer-links {
    display: flex;
    gap: 20px;
}

.footer-links a {
    color: #151515;
    font-size: 20px;
    opacity: 0.6;
    transition: opacity 0.3s ease;
    text-decoration: none;
}

.footer-links a:hover {
    opacity: 1;
}

/* ============ RESPONSIVE ============ */
@media (max-width: 768px) {
    .header {
        flex-direction: column;
        text-align: center;
    }

    .nav {
        justify-content: center;
    }

    .hero-title {
        font-size: 32px;
    }

    .form-grid {
        grid-template-columns: 1fr;
        gap: 15px;
    }

    .form-section {
        padding: 20px;
    }

    .analysis-grid {
        grid-template-columns: 1fr;
    }

    .step-actions {
        flex-direction: column;
    }

    .step-indicator {
        flex-wrap: wrap;
    }

    .step-line {
        width: 20px;
    }

    .result-page-content {
        padding: 20px;
    }

    .result-decision-text {
        font-size: 24px;
    }

    .result-probability-number {
        font-size: 36px;
    }

    .logo-text-main {
        font-size: 28px;
    }
}