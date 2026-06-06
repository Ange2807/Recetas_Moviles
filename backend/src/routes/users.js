import express from 'express';
import { users, recipes, groups } from '../db.js';
import { findUserById } from '../helpers.js';
import { normalizeEmail, normalizeText, publicUser } from '../store.js';

const router = express.Router();

router.get('/:id', async (request, response) => {
  const user = await findUserById(request.params.id);
  if (!user) {
    return response.status(404).json({ message: 'Usuario no encontrado.' });
  }

  return response.json({ user: publicUser(user) });
});

router.patch('/:id', async (request, response) => {
  const user = await findUserById(request.params.id);
  if (!user) {
    return response.status(404).json({ message: 'Usuario no encontrado.' });
  }

  const { name, email, bio, avatarUrl, password } = request.body || {};
  const update = {};

  if (typeof email === 'string') {
    const cleanEmail = normalizeEmail(email);
    const conflict = await users.findOne({ id: { $ne: user.id }, email: cleanEmail });
    if (conflict) {
      return response.status(409).json({ message: 'Ya existe un usuario con ese email o usuario.' });
    }
    update.email = cleanEmail;
  }

  if (typeof name === 'string') {
    update.name = normalizeText(name);
  }

  if (typeof bio === 'string') {
    update.bio = normalizeText(bio);
  }

  if (typeof avatarUrl === 'string') {
    update.avatarUrl = normalizeText(avatarUrl);
  }

  if (typeof password === 'string' && password.trim()) {
    update.password = normalizeText(password);
  }

  if (Object.keys(update).length > 0) {
    await users.updateOne({ id: user.id }, { $set: update });
  }

  const updatedUser = await findUserById(user.id);
  return response.json({ user: publicUser(updatedUser) });
});

router.delete('/:id', async (request, response) => {
  const user = await findUserById(request.params.id);
  if (!user) {
    return response.status(404).json({ message: 'Usuario no encontrado.' });
  }

  await users.deleteOne({ id: user.id });

  const deletedRecipes = await recipes.find({ ownerId: user.id }).project({ id: 1 }).toArray();
  const deletedRecipeIds = deletedRecipes.map((recipe) => recipe.id);
  if (deletedRecipeIds.length) {
    await recipes.deleteMany({ id: { $in: deletedRecipeIds } });
    await groups.updateMany({}, { $pull: { recipeIds: { $in: deletedRecipeIds } } });
  }

  const deletedGroupIds = (await groups.find({ ownerId: user.id }).project({ id: 1 }).toArray()).map((group) => group.id);
  if (deletedGroupIds.length) {
    await groups.deleteMany({ id: { $in: deletedGroupIds } });
    await recipes.updateMany({ groupIds: { $in: deletedGroupIds } }, { $pull: { groupIds: { $in: deletedGroupIds } } });
  }

  return response.status(204).send();
});

export default router;
