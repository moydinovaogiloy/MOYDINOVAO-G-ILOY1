// Telegram Bot API orqali xabar yuborish uchun backend server
// Node.js va Express.js kerak

const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Telegram Bot ma'lumotlari
const TELEGRAM_BOT_TOKEN = '7708273869:AAEni5d6LU4m1pWQQPp7VtXDEG7Vs2caq1g';
const TELEGRAM_CHAT_ID = 7885344082;

// Xabar yuborish endpoint
app.post('/send-message', async (req, res) => {
    ...
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server ishlamoqda' });
});

app.listen(PORT, () => {
    console.log(`Server http://localhost:${PORT} da ishlamoqda`);
});
