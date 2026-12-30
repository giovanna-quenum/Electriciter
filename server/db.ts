import "dotenv/config";
import pg from "pg";

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to start the API.");
}

export const pool = new Pool({ connectionString });

export async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS quote_requests (
      id BIGSERIAL PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      area VARCHAR(100) NOT NULL,
      service VARCHAR(100) NOT NULL,
      details TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query(`
    CREATE INDEX IF NOT EXISTS quote_requests_created_at_idx
    ON quote_requests (created_at DESC)
  `);
}
