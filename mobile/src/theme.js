export const COLORS = {
  bg: '#f7f3ef',
  card: '#ffffff',
  cardSoft: '#fbf8f4',
  text: '#251718',
  muted: '#6e6462',
  border: '#eadfda',
  accent: '#6f0f16',
  accentSoft: '#f3d8dc',
  danger: '#b81f22',
  dangerSoft: '#f9e3e4',
  success: '#276749'
};

export const SCREEN = {
  AUTH: 'auth',
  HOME: 'home',
  MY_RECIPES: 'my-recipes',
  GROUPS: 'groups',
  PROFILE: 'profile',
  RECIPE_DETAIL: 'recipe-detail',
  RECIPE_FORM: 'recipe-form',
  GROUP_DETAIL: 'group-detail',
  GROUP_FORM: 'group-form',
  PROFILE_EDIT: 'profile-edit'
};

export function sortByTitle(items) {
  return [...items].sort((left, right) => left.title.localeCompare(right.title, 'es', { sensitivity: 'base' }));
}

export function sortByName(items) {
  return [...items].sort((left, right) => left.name.localeCompare(right.name, 'es', { sensitivity: 'base' }));
}

export function initialsFromName(name) {
  return String(name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}
