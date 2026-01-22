const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.PGUSER || 'postgres',
  host: process.env.PGHOST || 'localhost',
  database: process.env.PGDATABASE || 'ruralia',
  password: process.env.PGPASSWORD || '123',
  port: process.env.PGPORT ? Number(process.env.PGPORT) : 5432,
});

async function init() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
      )
    `);
    console.log('Tabla users verificada/creada');
  } catch (err) {
    console.error('Error al inicializar la BD:', err.message || err);
    process.exit(1);
  }
}

init();

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
