import 'dotenv/config';
import express from 'express';
import NodeCache from 'node-cache';
import { subscribers, customers } from './db.js';

const app = express();
const cache = new NodeCache({ stdTTL: Number(process.env.CACHE_TTL) || 300 });

const VK_TOKEN = process.env.VK_ACCESS_TOKEN!;
const VK_GROUP = process.env.VK_GROUP_ID!;
const BOT_TOKEN = process.env.BOT_TOKEN!;

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

// Простая авторизация для админ-эндпоинтов
const adminAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (req.headers.authorization !== `Bearer ${process.env.ADMIN_SECRET}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

// VK Posts
app.get('/vk/posts', async (req, res) => {
  const count = Math.min(Number(req.query.count) || 10, 50);
  const cacheKey = `vk_posts_${count}`;
  
  const cached = cache.get(cacheKey);
  if (cached) return res.json(cached);

  try {
    const response = await fetch(
      `https://api.vk.com/method/wall.get?owner_id=-${VK_GROUP}&count=${count}&access_token=${VK_TOKEN}&v=5.131`
    );
    const data = await response.json();
    
    const posts = data.response?.items?.map((p: any) => ({
      id: p.id,
      text: p.text,
      date: new Date(p.date * 1000).toISOString(),
      image: p.attachments?.find((a: any) => a.type === 'photo')?.photo?.sizes?.find((s: any) => s.type === 'x')?.url
    })) || [];

    cache.set(cacheKey, posts);
    res.json(posts);
  } catch (e) {
    res.status(500).json({ error: 'VK API error' });
  }
});

// Подписка на уведомления
app.post('/subscribe', (req, res) => {
  const { chat_id, username } = req.body;
  if (!chat_id) return res.status(400).json({ error: 'chat_id required' });
  subscribers.add(chat_id, username);
  res.json({ ok: true });
});

app.delete('/subscribe/:chatId', (req, res) => {
  subscribers.remove(Number(req.params.chatId));
  res.json({ ok: true });
});

// CRM: заявки от клиентов
app.post('/leads', (req, res) => {
  const { chat_id, name, phone, message } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'name and phone required' });
  customers.add(chat_id || 0, name, phone, message || '');
  res.json({ ok: true });
});

// Админ: список заявок
app.get('/admin/leads', adminAuth, (req, res) => {
  res.json(customers.getAll());
});

// Админ: статистика
app.get('/admin/stats', adminAuth, (req, res) => {
  res.json({
    subscribers: subscribers.count(),
    leads: customers.getAll().length
  });
});

// Админ: отправить push всем подписчикам
app.post('/admin/broadcast', adminAuth, async (req, res) => {
  const { text, photo } = req.body;
  if (!text) return res.status(400).json({ error: 'text required' });

  const chatIds = subscribers.getAll();
  let sent = 0;

  for (const chatId of chatIds) {
    try {
      const method = photo ? 'sendPhoto' : 'sendMessage';
      const body = photo 
        ? { chat_id: chatId, photo, caption: text }
        : { chat_id: chatId, text };
      
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      sent++;
    } catch {}
  }

  res.json({ sent, total: chatIds.length });
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`🚀 API running on port ${process.env.PORT || 3000}`);
});
