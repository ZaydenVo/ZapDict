import Database from '@tauri-apps/plugin-sql';
import { resourceDir, join } from '@tauri-apps/api/path';

let dbInstance = null;

export async function getDb() {
  if (!dbInstance) {
    const resourcePath = await resourceDir();
    const dbPath = await join(resourcePath, 'resources', 'zapdict.db');

    dbInstance = await Database.load(`sqlite:${dbPath}`);
  }
  return dbInstance;
}
