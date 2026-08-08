// ==========================================
// Dictionary Service
// ==========================================

import { getDb } from './db';

export async function searchWord(searchItem) {
  if (!searchItem || !searchItem.trim()) return [];

  const db = await getDb();
  const query = `
    SELECT * FROM av
    WHERE word LIKE $1
    LIMIT 20
  `;

  return await db.select(query, [`${searchItem.trim()}%`]);
}

export async function getWordDetail(word) {
  if (!word) return null;

  const db = await getDb();
  const query = `SELECT * FROM av WHERE word = $1 LIMIT 1`;
  const results = await db.select(query, [word]);
  return results[0] || null;
}

// ==========================================
// Notebook Service
// ==========================================

export async function searchInNotebook(query) {
  if (!query || !query.trim()) return [];

  const db = await getDb();
  return await db.select(
    `SELECT n.id, n.word, n.note, w.pronounce 
     FROM notebook n
     JOIN av w ON n.word = w.word
     WHERE n.word LIKE $1
     GROUP BY n.word, n.id, n.note, n.created_at
     ORDER BY n.created_at DESC
     LIMIT 20`,
    [`${query.trim()}%`],
  );
}

export async function getNotebookList() {
  const db = await getDb();
  return await db.select(
    `SELECT n.id, n.word, n.note, n.created_at, w.pronounce, w.description 
     FROM notebook n
     JOIN av w ON n.word = w.word
     GROUP BY n.word, n.id, n.note, n.created_at
     ORDER BY n.created_at DESC`,
  );
}

export async function addWordToNotebook(word, note = '') {
  if (!word) return;

  const db = await getDb();
  return await db.execute(
    `INSERT OR REPLACE INTO notebook (word, note) VALUES ($1, $2)`,
    [word, note],
  );
}

export async function removeWordFromNotebook(word) {
  if (!word) return;

  const db = await getDb();
  return await db.execute(`DELETE FROM notebook WHERE word = $1`, [word]);
}

export async function isWordInNotebook(word) {
  if (!word) return false;

  const db = await getDb();
  const result = await db.select(
    `SELECT COUNT(*) as count FROM notebook WHERE word = $1`,
    [word],
  );

  return (result[0]?.count || 0) > 0;
}

export const getRandomNotebookWord = async () => {
  const db = await getDb();

  try {
    const result = await db.select(`
      SELECT n.word, w.pronounce, w.description 
      FROM notebook n
      JOIN av w ON n.word = w.word
      GROUP BY n.word, n.id
      ORDER BY RANDOM() 
      LIMIT 1
    `);
    return result.length > 0 ? result[0] : null;
  } catch (error) {
    console.error('Error fetching random word: ', error);
    return null;
  }
};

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
    GROUP BY h.word, h.id, h.searched_at
    ORDER BY h.searched_at DESC
  `);
}

export async function removeFromHistory(id) {
  if (!id) return;

  const db = await getDb();
  await db.execute(`DELETE FROM history WHERE id = $1`, [id]);
}

export async function clearAllHistory() {
  const db = await getDb();
  await db.execute(`DELETE FROM history`);
}
