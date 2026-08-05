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
  const query = `SELECT * FROM words WHERE word = $1 LIMIT 1`;
  const results = await db.select(query, [word]);
  return results[0] || null;
}
