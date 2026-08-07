import Database from '@tauri-apps/plugin-sql';
import { resourceDir, join } from '@tauri-apps/api/path';

let dbInstance = null;

async function getDb() {
  if (!dbInstance) {
    const resourcePath = await resourceDir();
    const dbPath = await join(resourcePath, 'resources', 'dictionary.db');

    dbInstance = await Database.load(`sqlite:${dbPath}`);

    // Notebook
    await dbInstance.execute(`
      CREATE TABLE IF NOT EXISTS notebook (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        word TEXT NOT NULL UNIQUE,
        note TEXT DEFAULT '',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // History
    await dbInstance.execute(`
      CREATE TABLE IF NOT EXISTS history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        word TEXT NOT NULL UNIQUE,
        searched_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);
  }
  return dbInstance;
}

// ==========================================
// Dictionary Service
// ==========================================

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

// ==========================================
// Notebook Service
// ==========================================

export async function searchInNotebook(query) {
  if (!query.trim()) return [];
  const db = await getDb();

  return await db.select(
    `SELECT n.id, n.word, n.note, w.pronounce 
     FROM notebook n
     JOIN av w ON n.word = w.word
     WHERE n.word LIKE $1
     GROUP BY n.word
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
     JOIN av w ON n.word = w.word
     GROUP BY n.word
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

export async function removeWordFromNotebook(word) {
  const db = await getDb();

  return await db.execute(`DELETE FROM notebook WHERE word = $1`, [word]);
}

export async function isWordInNotebook(word) {
  const db = await getDb();

  const result = await db.select(
    `SELECT COUNT(*) as count FROM notebook WHERE word = $1`,
    [word],
  );

  return (result[0]?.count || 0) > 0;
}

// ==========================================
// History Service
// ==========================================

export async function addToHistory(word) {
  if (!word) return;
  const db = await getDb();
  await db.execute(
    `INSERT INTO history (word, searched_at) 
     VALUES ($1, CURRENT_TIMESTAMP)
     ON CONFLICT(word) DO UPDATE SET searched_at = CURRENT_TIMESTAMP`,
    [word],
  );
}

export async function getHistoryList() {
  const db = await getDb();
  return await db.select(`
    SELECT h.id, h.word, h.searched_at, w.pronounce, w.description
    FROM history h
    JOIN av w ON h.word = w.word
    GROUP BY h.word
    ORDER BY h.searched_at DESC
  `);
}

export async function removeFromHistory(id) {
  const db = await getDb();
  await db.execute(`DELETE FROM history WHERE id = $1`, [id]);
}

export async function clearAllHistory() {
  const db = await getDb();
  await db.execute(`DELETE FROM history`);
}
