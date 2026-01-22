import 'dotenv/config';
import { Bot, InlineKeyboard, Context } from 'grammy';

const bot = new Bot(process.env.BOT_TOKEN!);

const MINI_APP_URL = process.env.MINI_APP_URL!;
const API_URL = process.env.API_URL || 'http://localhost:3000';
const ADMIN_SECRET = process.env.ADMIN_SECRET!;
const ADMIN_IDS = (process.env.ADMIN_IDS || '').split(',').map(Number).filter(Boolean);
const VK_URL = process.env.VK_GROUP_URL!;
const PHONE = process.env.SHOP_PHONE!;
const ADDRESS = process.env.SHOP_ADDRESS!;
const HOURS = process.env.SHOP_HOURS!;

const isAdmin = (ctx: Context) => ADMIN_IDS.includes(ctx.from?.id || 0);
const adminApi = (path: string, opts?: RequestInit) => 
  fetch(`${API_URL}${path}`, { ...opts, headers: { ...opts?.headers, Authorization: `Bearer ${ADMIN_SECRET}` } });

// Состояние для рассылки
const broadcastState = new Map<number, { text?: string; photo?: string }>();

// Главное меню
const mainMenu = new InlineKeyboard()
  .text('🆕 Новинки', 'new').text('🔥 Акции', 'sales').row()
  .text('📰 Новости', 'news').text('🏬 О магазине', 'about').row()
  .text('📍 Контакты', 'contacts').row()
  .text('🔔 Подписаться', 'subscribe').row()
  .webApp('🌐 Открыть каталог', MINI_APP_URL);

const adminMenu = new InlineKeyboard()
  .text('📊 Статистика', 'admin_stats').row()
  .text('📨 Рассылка', 'admin_broadcast').row()
  .text('📋 Заявки', 'admin_leads').row()
  .text('◀️ Выход', 'back');

// /start
bot.command('start', async (ctx) => {
  fetch(`${API_URL}/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: ctx.chat.id, username: ctx.from?.username })
  }).catch(() => {});

  await ctx.reply(
    `👔 *MEN'S ZONE*\n\nДобро пожаловать в магазин мужской одежды\\!\n\nУ нас вы найдёте стильную одежду для современных мужчин\\. Смотрите новинки и акции прямо здесь\\!`,
    { parse_mode: 'MarkdownV2', reply_markup: mainMenu }
  );
});

// /admin
bot.command('admin', async (ctx) => {
  if (!isAdmin(ctx)) return ctx.reply('⛔ Доступ запрещён');
  await ctx.reply('🔐 *Админ\\-панель*', { parse_mode: 'MarkdownV2', reply_markup: adminMenu });
});

// Статистика
bot.callbackQuery('admin_stats', async (ctx) => {
  if (!isAdmin(ctx)) return ctx.answerCallbackQuery({ text: '⛔ Нет доступа' });
  await ctx.answerCallbackQuery();
  
  const res = await adminApi('/admin/stats');
  const stats = await res.json();
  
  await ctx.editMessageText(
    `📊 *Статистика*\n\n👥 Подписчиков: ${stats.subscribers}\n📋 Заявок: ${stats.leads}`,
    { parse_mode: 'Markdown', reply_markup: new InlineKeyboard().text('◀️ Назад', 'admin_back') }
  );
});

// Заявки
bot.callbackQuery('admin_leads', async (ctx) => {
  if (!isAdmin(ctx)) return ctx.answerCallbackQuery({ text: '⛔ Нет доступа' });
  await ctx.answerCallbackQuery();
  
  const res = await adminApi('/admin/leads');
  const leads = await res.json();
  
  const text = leads.length 
    ? leads.slice(0, 10).map((l: any) => `👤 ${l.name}\n📞 ${l.phone}\n💬 ${l.message || '—'}\n📅 ${l.created_at}`).join('\n\n')
    : 'Заявок пока нет';
  
  await ctx.editMessageText(
    `📋 *Последние заявки*\n\n${text}`,
    { parse_mode: 'Markdown', reply_markup: new InlineKeyboard().text('◀️ Назад', 'admin_back') }
  );
});

// Рассылка - начало
bot.callbackQuery('admin_broadcast', async (ctx) => {
  if (!isAdmin(ctx)) return ctx.answerCallbackQuery({ text: '⛔ Нет доступа' });
  await ctx.answerCallbackQuery();
  broadcastState.set(ctx.from.id, {});
  
  await ctx.editMessageText(
    '📨 *Рассылка*\n\nОтправьте текст сообщения:',
    { parse_mode: 'Markdown', reply_markup: new InlineKeyboard().text('❌ Отмена', 'admin_back') }
  );
});

// Получение текста/фото для рассылки
bot.on('message', async (ctx, next) => {
  const state = broadcastState.get(ctx.from.id);
  if (!state || !isAdmin(ctx)) return next();

  if (!state.text) {
    state.text = ctx.message.text || ctx.message.caption || '';
    if (ctx.message.photo) {
      state.photo = ctx.message.photo[ctx.message.photo.length - 1].file_id;
    }
    broadcastState.set(ctx.from.id, state);
    
    const kb = new InlineKeyboard()
      .text('✅ Отправить', 'admin_send')
      .text('🖼 Добавить фото', 'admin_add_photo').row()
      .text('❌ Отмена', 'admin_back');
    
    await ctx.reply(
      `📝 *Превью:*\n\n${state.text}\n\n${state.photo ? '🖼 Фото прикреплено' : ''}`,
      { parse_mode: 'Markdown', reply_markup: kb }
    );
  } else if (ctx.message.photo) {
    state.photo = ctx.message.photo[ctx.message.photo.length - 1].file_id;
    broadcastState.set(ctx.from.id, state);
    
    await ctx.reply('🖼 Фото добавлено!', {
      reply_markup: new InlineKeyboard().text('✅ Отправить', 'admin_send').text('❌ Отмена', 'admin_back')
    });
  }
});

// Добавить фото
bot.callbackQuery('admin_add_photo', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.reply('🖼 Отправьте фото:');
});

// Отправка рассылки
bot.callbackQuery('admin_send', async (ctx) => {
  if (!isAdmin(ctx)) return ctx.answerCallbackQuery({ text: '⛔ Нет доступа' });
  
  const state = broadcastState.get(ctx.from.id);
  if (!state?.text) return ctx.answerCallbackQuery({ text: '❌ Нет текста' });
  
  await ctx.answerCallbackQuery({ text: '⏳ Отправляю...' });
  
  // Получаем file_path для фото
  let photoUrl: string | undefined;
  if (state.photo) {
    const fileRes = await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/getFile?file_id=${state.photo}`);
    const fileData = await fileRes.json();
    if (fileData.ok) {
      photoUrl = `https://api.telegram.org/file/bot${process.env.BOT_TOKEN}/${fileData.result.file_path}`;
    }
  }

  const res = await adminApi('/admin/broadcast', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: state.text, photo: photoUrl })
  });
  const result = await res.json();
  
  broadcastState.delete(ctx.from.id);
  
  await ctx.editMessageText(
    `✅ *Рассылка завершена*\n\nОтправлено: ${result.sent}/${result.total}`,
    { parse_mode: 'Markdown', reply_markup: new InlineKeyboard().text('◀️ Назад', 'admin_back') }
  );
});

// Назад в админку
bot.callbackQuery('admin_back', async (ctx) => {
  if (!isAdmin(ctx)) return ctx.answerCallbackQuery({ text: '⛔ Нет доступа' });
  await ctx.answerCallbackQuery();
  broadcastState.delete(ctx.from.id);
  await ctx.editMessageText('🔐 *Админ\\-панель*', { parse_mode: 'MarkdownV2', reply_markup: adminMenu });
});

// Новинки
bot.callbackQuery('new', async (ctx) => {
  await ctx.answerCallbackQuery();
  const kb = new InlineKeyboard()
    .webApp('Смотреть все новинки', `${MINI_APP_URL}/new`)
    .row().text('◀️ Назад', 'back');
  await ctx.editMessageText('🆕 *Новинки*\n\nСвежие поступления уже в магазине\\!', 
    { parse_mode: 'MarkdownV2', reply_markup: kb });
});

// Акции
bot.callbackQuery('sales', async (ctx) => {
  await ctx.answerCallbackQuery();
  const kb = new InlineKeyboard()
    .webApp('Смотреть акции', `${MINI_APP_URL}/sales`)
    .row().text('◀️ Назад', 'back');
  await ctx.editMessageText('🔥 *Акции*\n\nСпециальные предложения и скидки\\!',
    { parse_mode: 'MarkdownV2', reply_markup: kb });
});

// Новости
bot.callbackQuery('news', async (ctx) => {
  await ctx.answerCallbackQuery();
  const kb = new InlineKeyboard()
    .webApp('Читать новости', `${MINI_APP_URL}/news`)
    .url('Открыть ВК', VK_URL)
    .row().text('◀️ Назад', 'back');
  await ctx.editMessageText('📰 *Новости*\n\nПоследние обновления из нашей группы ВК\\!',
    { parse_mode: 'MarkdownV2', reply_markup: kb });
});

// О магазине
bot.callbackQuery('about', async (ctx) => {
  await ctx.answerCallbackQuery();
  const kb = new InlineKeyboard()
    .webApp('Подробнее', `${MINI_APP_URL}/about`)
    .row().text('◀️ Назад', 'back');
  await ctx.editMessageText(
    `🏬 *О магазине*\n\nMEN'S ZONE — магазин мужской одежды\\.\n\nМы предлагаем качественную одежду для стильных мужчин: рубашки, брюки, куртки и аксессуары\\.`,
    { parse_mode: 'MarkdownV2', reply_markup: kb }
  );
});

// Контакты
bot.callbackQuery('contacts', async (ctx) => {
  await ctx.answerCallbackQuery();
  const kb = new InlineKeyboard()
    .url('Написать в ВК', VK_URL)
    .url('📞 Позвонить', `tel:${PHONE.replace(/\D/g, '')}`)
    .row().text('◀️ Назад', 'back');
  await ctx.editMessageText(
    `📍 *Контакты*\n\n🏠 ${ADDRESS}\n🕐 ${HOURS}\n📞 ${PHONE}`.replace(/[-.]/g, '\\$&'),
    { parse_mode: 'MarkdownV2', reply_markup: kb }
  );
});

// Назад в меню
bot.callbackQuery('back', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageText(
    `👔 *MEN'S ZONE*\n\nВыберите раздел:`,
    { parse_mode: 'MarkdownV2', reply_markup: mainMenu }
  );
});

// Подписка на уведомления
bot.callbackQuery('subscribe', async (ctx) => {
  await ctx.answerCallbackQuery();
  const kb = new InlineKeyboard()
    .text('✅ Подписаться', 'do_subscribe')
    .text('❌ Отписаться', 'do_unsubscribe')
    .row().text('◀️ Назад', 'back');
  await ctx.editMessageText(
    '🔔 *Уведомления*\n\nПодпишитесь, чтобы получать новости о новинках и акциях\\!',
    { parse_mode: 'MarkdownV2', reply_markup: kb }
  );
});

bot.callbackQuery('do_subscribe', async (ctx) => {
  await fetch(`${API_URL}/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: ctx.chat!.id, username: ctx.from?.username })
  }).catch(() => {});
  await ctx.answerCallbackQuery({ text: '✅ Вы подписаны на уведомления!' });
});

bot.callbackQuery('do_unsubscribe', async (ctx) => {
  await fetch(`${API_URL}/subscribe/${ctx.chat!.id}`, { method: 'DELETE' }).catch(() => {});
  await ctx.answerCallbackQuery({ text: '❌ Вы отписались от уведомлений' });
});

bot.start();
console.log('🤖 Bot started');
