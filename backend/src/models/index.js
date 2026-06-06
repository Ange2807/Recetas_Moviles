import { collectionName as usersName, getUsersCollection } from './users.js';
import { collectionName as recipesName, getRecipesCollection } from './recipes.js';
import { collectionName as groupsName, getGroupsCollection } from './groups.js';

export const collectionNames = [usersName, recipesName, groupsName];

export function getCollections(db) {
  return {
    users: getUsersCollection(db),
    recipes: getRecipesCollection(db),
    groups: getGroupsCollection(db)
  };
}

export async function ensureCollections(db) {
  const existing = await db.listCollections({}, { nameOnly: true }).toArray();
  const existingNames = new Set(existing.map((item) => item.name));

  for (const collectionName of collectionNames) {
    if (!existingNames.has(collectionName)) {
      await db.createCollection(collectionName);
      existingNames.add(collectionName);
    }
  }
}
