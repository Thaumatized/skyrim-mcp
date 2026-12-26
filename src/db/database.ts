import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import fs from 'fs';
import * as dotenv from 'dotenv';

dotenv.config();

export async function initDb() {
  const dbPath = process.env.GAME_MEMORY_DB_PATH || path.join(__dirname, '../../db/game_memory.db');
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  const schemaPath = path.join(__dirname, '../schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf8');
  await db.exec(schema);

  return db;
}
