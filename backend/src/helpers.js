import { users, groups, recipes } from './db.js';
import { sortByName } from './store.js';

export async function findUserById(id) {
  return users.findOne({ id });
}

export async function findRecipeById(id) {
  return recipes.findOne({ id });
}

export async function findGroupById(id) {
  return groups.findOne({ id });
}

export async function attachRecipeGroups(recipe) {
  if (!recipe) return recipe;
  const groupIds = Array.isArray(recipe.groupIds) ? recipe.groupIds : [];
  const groupList = groupIds.length
    ? await groups.find({ id: { $in: groupIds } }).toArray()
    : [];

  const sanitizedRecipe = { ...recipe };
  delete sanitizedRecipe.imageUrl;

  return { ...sanitizedRecipe, groups: groupList };
}

export async function addRecipeToGroups(recipeId, groupIds) {
  if (!Array.isArray(groupIds) || groupIds.length === 0) return;
  await groups.updateMany({ id: { $in: groupIds } }, { $addToSet: { recipeIds: recipeId } });
}

export async function removeRecipeFromGroups(recipeId, groupIds) {
  if (!Array.isArray(groupIds) || groupIds.length === 0) return;
  await groups.updateMany({ id: { $in: groupIds } }, { $pull: { recipeIds: recipeId } });
}

export async function removeRecipeFromAllGroups(recipeId) {
  await groups.updateMany({}, { $pull: { recipeIds: recipeId } });
}

export async function removeGroupFromRecipes(groupId) {
  await recipes.updateMany({}, { $pull: { groupIds: groupId } });
}

export async function syncRecipeGroupIds(recipe, groupIds) {
  if (!Array.isArray(groupIds)) {
    recipe.groupIds = [];
    return;
  }

  const groupList = await groups
    .find({ id: { $in: groupIds } })
    .project({ id: 1 })
    .toArray();

  recipe.groupIds = Array.from(new Set(groupList.map((group) => group.id)));
}

export function diffArray(oldItems = [], newItems = []) {
  const oldSet = new Set(oldItems);
  return {
    added: newItems.filter((item) => !oldSet.has(item)),
    removed: oldItems.filter((item) => !newItems.includes(item))
  };
}
