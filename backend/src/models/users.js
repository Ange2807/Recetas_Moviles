export const collectionName = 'users';

export function getUsersCollection(db) {
  return db.collection(collectionName);
}
