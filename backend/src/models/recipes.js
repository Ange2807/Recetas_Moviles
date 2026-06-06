export const collectionName = 'recipes';

export function getRecipesCollection(db) {
  return db.collection(collectionName);
}
