import express from 'express';
import { groups, recipes } from '../db.js';
import { findGroupById, findRecipeById, attachRecipeGroups } from '../helpers.js';
import { nextId, normalizeText, sortByName } from '../store.js';

const router = express.Router();

router.get('/', async (request, response) => {
  const { ownerId } = request.query;
  const query = {};

  if (ownerId) {
    query.ownerId = ownerId;
  }

  const groupList = await groups.find(query).toArray();
  const normalizedGroups = await Promise.all(
    groupList.map(async (group) => {
      const recipesInGroup = await recipes.find({ groupIds: group.id }).toArray();
      return {
        ...group,
        recipes: sortByName(recipesInGroup.map((recipe) => ({ ...recipe, groups: [] })), 'title')
      };
    })
  );

  return response.json({ groups: sortByName(normalizedGroups, 'name') });
});

router.get('/:id', async (request, response) => {
  const group = await findGroupById(request.params.id);
  if (!group) {
    return response.status(404).json({ message: 'Grupo no encontrado.' });
  }

  const recipesInGroup = await recipes.find({ groupIds: group.id }).toArray();
  const attachedRecipes = await Promise.all(recipesInGroup.map(attachRecipeGroups));
  return response.json({ group: { ...group, recipes: sortByName(attachedRecipes, 'title') } });
});

router.post('/', async (request, response) => {
  const { name, description, ownerId } = request.body || {};
  const cleanName = normalizeText(name);
  const cleanOwnerId = normalizeText(ownerId);

  if (!cleanName || !cleanOwnerId) {
    return response.status(400).json({ message: 'Nombre y ownerId son obligatorios.' });
  }

  const group = {
    id: nextId('group'),
    name: cleanName,
    description: normalizeText(description),
    ownerId: cleanOwnerId,
    recipeIds: [],
    createdAt: new Date().toISOString()
  };

  await groups.insertOne(group);
  return response.status(201).json({ group });
});

router.patch('/:id', async (request, response) => {
  const group = await findGroupById(request.params.id);
  if (!group) {
    return response.status(404).json({ message: 'Grupo no encontrado.' });
  }

  const { name, description } = request.body || {};
  const update = {};

  if (typeof name === 'string') {
    update.name = normalizeText(name);
  }

  if (typeof description === 'string') {
    update.description = normalizeText(description);
  }

  if (Object.keys(update).length > 0) {
    await groups.updateOne({ id: group.id }, { $set: update });
  }

  const updatedGroup = await findGroupById(group.id);
  return response.json({ group: updatedGroup });
});

router.delete('/:id', async (request, response) => {
  const group = await findGroupById(request.params.id);
  if (!group) {
    return response.status(404).json({ message: 'Grupo no encontrado.' });
  }

  const recipesToDelete = await recipes
    .find({ ownerId: group.ownerId, groupIds: group.id })
    .project({ id: 1 })
    .toArray();
  const deletedRecipeIds = recipesToDelete.map((recipe) => recipe.id);

  if (deletedRecipeIds.length) {
    await recipes.deleteMany({ id: { $in: deletedRecipeIds } });
    await groups.updateMany({}, { $pull: { recipeIds: { $in: deletedRecipeIds } } });
  }

  await recipes.updateMany({ groupIds: group.id }, { $pull: { groupIds: group.id } });
  await groups.deleteOne({ id: group.id });

  return response.status(204).send();
});

router.post('/:id/recipes', async (request, response) => {
  const group = await findGroupById(request.params.id);
  const { recipeId } = request.body || {};
  const recipe = await findRecipeById(recipeId);

  if (!group || !recipe) {
    return response.status(404).json({ message: 'Grupo o receta no encontrado.' });
  }

  await recipes.updateOne({ id: recipe.id }, { $addToSet: { groupIds: group.id } });
  await groups.updateOne({ id: group.id }, { $addToSet: { recipeIds: recipe.id } });

  const updatedRecipe = await findRecipeById(recipe.id);
  return response.json({ recipe: await attachRecipeGroups(updatedRecipe) });
});

router.delete('/:id/recipes/:recipeId', async (request, response) => {
  const recipe = await findRecipeById(request.params.recipeId);
  if (!recipe) {
    return response.status(404).json({ message: 'Receta no encontrada.' });
  }

  await recipes.updateOne({ id: recipe.id }, { $pull: { groupIds: request.params.id } });
  await groups.updateOne({ id: request.params.id }, { $pull: { recipeIds: recipe.id } });

  return response.status(204).send();
});

export default router;
