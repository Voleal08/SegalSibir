const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware (Разрешаем запросы с Фронтенда)
app.use(cors());
app.use(bodyParser.json());

// --- БАЗА ДАННЫХ В ПАМЯТИ (Для демо) ---

// 1. ЭНДПОИНТ АВТОРИЗАЦИИ
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    // Проверяем данные
    if (email === 'admin@segal.ai' && password === 'password123') {
        // Возвращаем успешный ответ и "токен"
        res.status(200).json({ 
            message: 'Успешный вход', 
            token: 'segal-fake-jwt-token-777',
            user: { name: 'Алексей С.', role: 'Инженер ML' }
        });
    } else {
        // Возвращаем ошибку (красиво отобразится на фронте)
        res.status(401).json({ message: 'Неверный email или пароль' });
    }
});

// 2. ЭНДПОИНТ ПОЛУЧЕНИЯ ДАННЫХ ДЛЯ ДАШБОРДА
app.get('/api/stats', (req, res) => {
    res.json({
        totalBatches: 1284,
        defectRate: '2.4%',
        criticalAlerts: 3,
        accuracy: '98.7%'
    });
});

// 3. ЭНДПОИНТ ТАБЛИЦЫ ПАРТИЙ
app.get('/api/batches', (req, res) => {
    const batches = [
        { id: 'B-8839', date: '26 Окт 2023, 11:30', product: 'Сплав A7', status: 'critical', risk: '85%' },
        { id: 'B-8838', date: '26 Окт 2023, 10:15', product: 'Сплав A7', status: 'ok', risk: '2%' },
        { id: 'B-8837', date: '26 Окт 2023, 09:00', product: 'Сплав B2', status: 'warning', risk: '45%' },
    ];
    res.json(batches);
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`🚀 Backend SEGAL.AI запущен на порту ${PORT}`);
    console.log(`🔗 Адрес для API: http://localhost:${PORT}/api/`);
});