import { getDb } from './db';

export async function getSettings() {
  const db = await getDb();
  const rows = await db.select('SELECT * FROM settings');

  const settings = {};
  rows.forEach((row) => {
    try {
      settings[row.key] = JSON.parse(row.value);
    } catch {
      settings[row.key] = row.value;
    }
  });

  return settings;
}

export async function updateSetting(key, value) {
  const db = await getDb();
  const stringValue = JSON.stringify(value);

  await db.execute(
    `INSERT INTO settings (key, value) VALUES ($1, $2)
     ON CONFLICT(key) DO UPDATE SET value = $2;`,
    [key, stringValue],
  );
}
