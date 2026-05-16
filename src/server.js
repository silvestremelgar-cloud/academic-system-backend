import app from './app.js';
import './config/db.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(process.env.DATABASE_URL);
  console.log(`🚀 Servidor ejecutándose en puerto ${env.port}`);
});

