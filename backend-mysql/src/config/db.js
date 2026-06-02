import mysql from 'mysql2/promise';
import { env } from './env.js';

const pool = mysql.createPool({
  host: env.dbHost,
  user: env.dbUser,
  password: env.dbPassword,
  database: env.dbName,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

/** Helper for executing queries using the pool */
export const query = async (sql, params) => {
  const [results] = await pool.execute(sql, params);
  return results;
};

export default pool;