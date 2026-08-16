// /api/booking.js — Vercel serverless function
// Receives the contact form POST and forwards it to your Telegram bot.
// Requires two environment variables set in the Vercel project settings:
//   TELEGRAM_BOT_TOKEN  — the token from BotFather
//   TELEGRAM_CHAT_ID    — the chat/group id where messages should land

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, phone, message } = req.body || {};

  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and phone are required' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({ error: 'Server not configured' });
  }

  const text =
    `🔔 New booking request — Makkon website\n\n` +
    `👤 Name: ${name}\n` +
    `📞 Phone: ${phone}\n` +
    `💬 Message: ${message && message.trim() ? message : '—'}`;

  try {
    const resp = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text })
    });
    const data = await resp.json();
    if (!data.ok) {
      throw new Error(data.description || 'Telegram API error');
    }
    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
