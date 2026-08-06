import Database from '@tauri-apps/plugin-sql';
import { resourceDir, join } from '@tauri-apps/api/path';

let dbInstance = null;

async function getDb() {
  if (!dbInstance) {
    const resourcePath = await resourceDir();
    const dbPath = await join(resourcePath, 'resources', 'dictionary.db');

    dbInstance = await Database.load(`sqlite:${dbPath}`);
  }
  return dbInstance;
}

// Dictionary Service

export async function searchWord(searchItem) {
  if (!searchItem.trim()) return [];

  const db = await getDb();

  const query = `
        SELECT * FROM av
        WHERE word LIKE $1
        LIMIT 20
    `;

  const results = await db.select(query, [`${searchItem.trim()}%`]);
  return results;
}

export async function getWordDetail(word) {
  const db = await getDb();
  const query = `SELECT * FROM av WHERE word = $1 LIMIT 1`;
  const results = await db.select(query, [word]);
  return results[0] || null;
}

// Notebook Service

export async function initNotebookTable() {
  const db = await getDb();
  await db.execute(`
      CREATE TABLE IF NOT EXISTS notebook (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        word TEXT NOT NULL UNIQUE,
        note TEXT DEFAULT '',
        created_ad DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);
}

export async function searchInNotebook(query) {
  if (!query.trim()) return [];
  const db = await getDb();

  return await db.select(
    `SELECT n.id, n.word, n.note, w.pronounce 
     FROM notebook n
     JOIN words w ON n.word = w.word
     WHERE n.word LIKE $1
     ORDER BY n.created_at DESC
     LIMIT 20`,
    [`${query}%`],
  );
}

export async function getNotebookList() {
  const db = await getDb();

  return await db.select(
    `SELECT n.id, n.word, n.note, n.created_at, w.pronounce, w.description 
     FROM notebook n
     JOIN words w ON n.word = w.word
     ORDER BY n.created_at DESC`,
  );
}

export async function addWordToNotebook(word, note = '') {
  const db = await getDb();

  return await db.execute(
    `INSERT OR REPLACE INTO notebook (word, note) VALUES ($1, $2)`,
    [word, note],
  );
}

export async function getNotebookCount() {
  const db = await getDb();

  const result = await db.select(`SELECT COUNT(*) as total FROM notebook`);

  return result[0]?.total || 0;
}
