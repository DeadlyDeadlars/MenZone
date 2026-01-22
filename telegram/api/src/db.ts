import Database from 'better-sqlite3';

const db = new Database('menszone.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS subscribers (
    chat_id INTEGER PRIMARY KEY,
    username TEXT,
    subscribed_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    chat_id INTEGER,
    name TEXT,
    phone TEXT,
    message TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

export const subscribers = {
  add: (chatId: number, username?: string) => {
    db.prepare('INSERT OR IGNORE INTO subscribers (chat_id, username) VALUES (?, ?)').run(chatId, username);
  },
  remove: (chatId: number) => {
    db.prepare('DELETE FROM subscribers WHERE chat_id = ?').run(chatId);
  },
  getAll: (): number[] => {
    return db.prepare('SELECT chat_id FROM subscribers').all().map((r: any) => r.chat_id);
  },
  count: (): number => {
    return (db.prepare('SELECT COUNT(*) as c FROM subscribers').get() as any).c;
  }
};

export const customers = {
  add: (chatId: number, name: string, phone: string, message: string) => {
    db.prepare('INSERT INTO customers (chat_id, name, phone, message) VALUES (?, ?, ?, ?)').run(chatId, name, phone, message);
  },
  getAll: () => {
    return db.prepare('SELECT * FROM customers ORDER BY created_at DESC').all();
  },
  getRecent: (limit = 10) => {
    return db.prepare('SELECT * FROM customers ORDER BY created_at DESC LIMIT ?').all(limit);
  }
};

export default db;
