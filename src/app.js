import express from 'express';
import cors from 'cors';
import { authMiddleware } from './middleware/auth.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Backend funcionando correctamente'
  });
});

app.get('/protected', authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: 'Ruta protegida',
    user: req.user
  });
});


export default app;