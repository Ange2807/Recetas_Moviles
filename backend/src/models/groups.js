export const collectionName = 'groups';

export function getGroupsCollection(db) {
  return db.collection(collectionName);
}
