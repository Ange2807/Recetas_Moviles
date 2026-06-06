import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import './db.js';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import recipeRoutes from './routes/recipes.js';
import groupRoutes from './routes/groups.js';
import uploadRoutes from './routes/uploads.js';

const app = express();
const port = process.env.PORT || 4000;
const uploadsPath = path.resolve('uploads');
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}

app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(uploadsPath));

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/recipes', recipeRoutes);
app.use('/groups', groupRoutes);
app.use('/upload', uploadRoutes);

app.get('/health', (_request, response) => {
  response.json({ ok: true, name: 'Recipe Haven API' });
});

app.use((_request, response) => {
  response.status(404).json({ message: 'Ruta no encontrada.' });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Recipe Haven API running on http://0.0.0.0:${port}`);
});
