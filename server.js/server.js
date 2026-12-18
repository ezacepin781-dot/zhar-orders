const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

app.get('/', (req, res) => {
  res.send('ZHAR server is running!');
});

app.post('/order', async (req, res) => {
  try {
    const order = req.body;

    const message = `
🔥 НОВЫЙ ЗАКАЗ — ЖАР

👤 Имя: ${order.name}
📞 Телефон: ${order.phone}
📍 Адрес: ${order.address}

🍔 Заказ:
${order.items}

💰 Сумма: ${order.total} ₽
💳 Оплата: ${order.payment}
`;

    const response = await fetch(
      `https://api.telegram.org/bot${TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message
        })
      }
    );

    const result = await response.json();

    if (!result.ok) throw new Error('Telegram error');

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

app.listen(process.env.PORT || 3000);
