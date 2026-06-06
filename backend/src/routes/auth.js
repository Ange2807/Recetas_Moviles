import express from 'express';
import { users } from '../db.js';
import { nextId, normalizeEmail, normalizeText, publicUser } from '../store.js';

const router = express.Router();

router.post('/register', async (request, response) => {
  const { name, email, password } = request.body || {};
  const cleanName = normalizeText(name);
  const cleanEmail = normalizeEmail(email);
  const cleanPassword = normalizeText(password);

  if (!cleanName || !cleanEmail || !cleanPassword) {
    return response.status(400).json({ message: 'Nombre, email y contraseña son obligatorios.' });
  }

  const exists = await users.findOne({ email: cleanEmail });
  if (exists) {
    return response.status(409).json({ message: 'Ya existe un usuario con ese email o usuario.' });
  }

  const user = {
    id: nextId('user'),
    name: cleanName,
    email: cleanEmail,
    password: cleanPassword,
    bio: '',
    avatarUrl: '',
    createdAt: new Date().toISOString()
  };

  await users.insertOne(user);
  return response.status(201).json({ user: publicUser(user) });
});

router.post('/login', async (request, response) => {
  const { email, password } = request.body || {};
  const cleanEmail = normalizeEmail(email);
  const cleanPassword = normalizeText(password);

  if (!cleanEmail || !cleanPassword) {
    return response.status(400).json({ message: 'Email y contraseña son obligatorios.' });
  }

  const user = await users.findOne({ email: cleanEmail, password: cleanPassword });
  if (!user) {
    return response.status(401).json({ message: 'Credenciales inválidas.' });
  }

  return response.json({ user: publicUser(user) });
});

export default router;
