import app from './app.js';
import './config/db.js';
import { env } from './config/env.js';
import { generateToken } from './utils/jwt.js';

const token = generateToken({
  id: 1,
  role: 'student'
});

console.log(token);

app.listen(env.port, () => {
  console.log(`🚀 Servidor ejecutándose en puerto ${env.port}`);
});