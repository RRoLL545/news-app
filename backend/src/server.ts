import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

/**
 * Middleware
 */
app.use(cors());
app.use(express.json());

/**
 * Базовый роут
 */
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'Разработка',
    secretKey: process.env.JWT_SECRET ? 'Секретный ключ загружен' : 'Секретный ключ не загружен',
  });
});

/**
 * Запуск сервера
 */
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
