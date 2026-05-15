import pkg from 'pg';
import { env } from './env.js';

const { Pool } = pkg;

const pool = new Pool({
  host: env.dbHost,
  port: env.dbPort,
  user: env.dbUser,
  password: env.dbPassword,
  database: env.dbName
});

pool.connect()
  .then(() => {
    console.log('✅ PostgreSQL conectado');
  })
  .catch((error) => {
    console.error('❌ Error PostgreSQL:', error);
  });

export default pool;