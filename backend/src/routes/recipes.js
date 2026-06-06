import express from 'express';
import { recipes, groups } from '../db.js';
import {
  findRecipeById,
  attachRecipeGroups,
  syncRecipeGroupIds,
  addRecipeToGroups,
  removeRecipeFromGroups,
  removeRecipeFromAllGroups,
  diffArray
} from '../helpers.js';
import { nextId, normalizeText, sortByName } from '../store.js';

const router = express.Router();

router.get('/', async (request, response) => {
  const { scope, userId } = request.query;
  const query = {};

  if (scope === 'personal') {
    if (!userId) {
      return response.json({ recipes: [] });
    }
    query.ownerId = userId;
  }

  if (scope === 'general') {
    query.scope = { $ne: 'hidden' };
  }

  const recipesList = await recipes.find(query).toArray();
  const recipesWithGroups = await Promise.all(recipesList.map(attachRecipeGroups));
  return response.json({ recipes: sortByName(recipesWithGroups, 'title') });
});

router.get('/:id', async (request, response) => {
  const recipe = await findRecipeById(request.params.id);
  if (!recipe) {
    return response.status(404).json({ message: 'Receta no encontrada.' });
  }

  if (recipe.scope === 'personal') {
    const { userId } = request.query;
    if (!userId || userId !== recipe.ownerId) {
      return response.status(404).json({ message: 'Receta no encontrada.' });
    }
  }

  return response.json({ recipe: await attachRecipeGroups(recipe) });
});

router.post('/', async (request, response) => {
  const { title, description, ownerId, ingredients, steps, groupIds, scope } = request.body || {};
  const cleanTitle = normalizeText(title);
  const cleanOwnerId = normalizeText(ownerId);

  if (!cleanTitle || !cleanOwnerId) {
    return response.status(400).json({ message: 'Título y ownerId son obligatorios.' });
  }

  const recipe = {
    id: nextId('recipe'),
    title: cleanTitle,
    description: normalizeText(description),
    ownerId: cleanOwnerId,
    scope: scope === 'personal' ? 'personal' : 'general',
    groupIds: [],
    ingredients: Array.isArray(ingredients) ? ingredients : [],
    steps: Array.isArray(steps) ? steps : [],
    createdAt: new Date().toISOString()
  };

  await syncRecipeGroupIds(recipe, groupIds);
  await recipes.insertOne(recipe);
  await addRecipeToGroups(recipe.id, recipe.groupIds);

  return response.status(201).json({ recipe: await attachRecipeGroups(recipe) });
});

router.patch('/:id', async (request, response) => {
  const recipe = await findRecipeById(request.params.id);
  if (!recipe) {
    return response.status(404).json({ message: 'Receta no encontrada.' });
  }

  const { title, description, ingredients, steps, groupIds, scope } = request.body || {};
  const update = {};
  const oldGroupIds = Array.isArray(recipe.groupIds) ? [...recipe.groupIds] : [];

  if (typeof title === 'string') {
    update.title = normalizeText(title);
  }

  if (typeof description === 'string') {
    update.description = normalizeText(description);
  }

  if (Array.isArray(ingredients)) {
    update.ingredients = ingredients;
  }

  if (Array.isArray(steps)) {
    update.steps = steps;
  }

  if (typeof scope === 'string') {
    update.scope = scope === 'personal' ? 'personal' : 'general';
  }

  if (Array.isArray(groupIds)) {
    const tempRecipe = { ...recipe, ...update, groupIds: [] };
    await syncRecipeGroupIds(tempRecipe, groupIds);
    update.groupIds = tempRecipe.groupIds;
    const { added, removed } = diffArray(oldGroupIds, update.groupIds);
    await addRecipeToGroups(recipe.id, added);
    await removeRecipeFromGroups(recipe.id, removed);
  }

  if (Object.keys(update).length > 0) {
    await recipes.updateOne({ id: recipe.id }, { $set: update });
  }

  const updatedRecipe = await findRecipeById(recipe.id);
  return response.json({ recipe: await attachRecipeGroups(updatedRecipe) });
});

router.delete('/:id', async (request, response) => {
  const recipe = await findRecipeById(request.params.id);
  if (!recipe) {
    return response.status(404).json({ message: 'Receta no encontrada.' });
  }

  await recipes.deleteOne({ id: recipe.id });
  await removeRecipeFromAllGroups(recipe.id);

  return response.status(204).send();
});

export default router;
