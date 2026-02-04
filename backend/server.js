const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = 5000;

// ВАЖНО: Разрешаем ВСЕ origin для разработки
app.use(cors());

const API_KEY = '0536b8f393d2454cba89a5df325d263f';
const API_BASE = 'https://api.football-data.org/v4';

app.get('/api/competitions/:id/standings', async (req, res) => {
    try {
        const { id } = req.params;
        console.log(`[${new Date().toISOString()}] Запрос таблицы: ${id}`);
        
        const response = await fetch(`${API_BASE}/competitions/${id}/standings`, {
            headers: { 'X-Auth-Token': API_KEY }
        });
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        console.log(`[${new Date().toISOString()}] Данные получены для ${id}`);
        res.json(data);
    } catch (error) {
        console.error('Ошибка:', error);
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/news', (req, res) => {
    res.json([
        { id: 1, title: 'Сезон 2025/26', date: '2026-02-03', content: 'Лидеры определяются.' },
        { id: 2, title: 'Трансферы', date: '2026-02-02', content: 'Клубы ищут усиления.' }
    ]);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`=========================================`);
    console.log(`✅ BACKEND ЗАПУЩЕН НА ПОРТУ ${PORT}`);
    console.log(`��� CORS: РАЗРЕШЕНЫ ВСЕ ORIGIN`);
    console.log(`��� API: http://localhost:${PORT}`);
    console.log(`=========================================`);
});
