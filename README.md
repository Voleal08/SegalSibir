# SEGAL.AI — Интеллектуальная система прогнозирования дефектов

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## О проекте

SEGAL.AI — это интеллектуальная веб-система для мониторинга производственных процессов и прогнозирования дефектов алюминиевого профиля на Литейно-Прессовом Заводе «Сегал» (г. Красноярск).

## Функциональность

- 📊 **Мониторинг в реальном времени** — отслеживание параметров производства
- 🤖 **AI-прогнозирование** — расчёт вероятности брака с помощью ML
- 📈 **Визуализация данных** — интерактивные графики и дашборды
- ⚠️ **Система оповещений** — автоматические предупреждения
- 🧠 **AI-аналитика** — исследование влияния параметров на качество

## Технологии

### Frontend
- React 18
- Vite
- Tailwind CSS
- Recharts
- Lucide React

### Backend
- Node.js
- Express.js
- REST API

## Запуск

### Требования

- Node.js 18+
- npm

### Установка и запуск

```bash
# Клонирование репозитория
cd segal-ai-system

# Установка зависимостей backend
cd backend
npm install

# Установка зависимостей frontend
cd ../frontend
npm install

# Запуск backend (в одном терминале)
cd backend
npm start

# Запуск frontend (в другом терминале)
cd frontend
npm run dev
```

### Доступ

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Структура проекта

```
segal-ai-system/
├── backend/                 # Серверная часть
│   ├── server.js           # Express сервер + ML логика
│   └── package.json
├── frontend/               # Клиентская часть
│   ├── src/
│   │   ├── components/    # React компоненты
│   │   ├── pages/        # Страницы приложения
│   │   └── App.jsx       # Главный компонент
│   └── package.json
└── docs/                  # Документация
```

## API Endpoints

| Endpoint | Метод | Описание |
|----------|-------|----------|
| `/api/health` | GET | Проверка работоспособности |
| `/api/dashboard/stats` | GET | Статистика дашборда |
| `/api/ml/realtime` | GET | Текущие данные ML |
| `/api/ml/predict` | POST | Предсказание риска |
| `/api/ml/statistics` | GET | Статистика ML |
| `/api/batches` | GET | Список партий |
| `/api/alerts` | GET | Список оповещений |

## ML Модель

Система использует алгоритм Gradient Boosting для прогнозирования дефектов на основе следующих параметров:

- Температура (°C)
- Давление пресса (тс)
- Скорость прессования (м/с)
- Химический состав (Al, Mg, Si)
- Температура закалки (°C)
- Скорость охлаждения (°C/с)

## Авторы

Команда SEGAL.AI

## Лицензия

MIT License
