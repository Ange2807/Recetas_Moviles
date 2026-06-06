const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4000';

function buildQuery(params) {
  const entries = Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== '');

  if (!entries.length) {
    return '';
  }

  return `?${entries.map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`).join('&')}`;
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  let payload = null;
  const contentType = response.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    payload = await response.json();
  }

  if (!response.ok) {
    throw new Error(payload?.message || 'Ocurrió un error con la petición.');
  }

  return payload;
}

export function registerUser(data) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

export function loginUser(data) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

export function updateUser(userId, data) {
  return request(`/users/${userId}`, {
    method: 'PATCH',
    body: JSON.stringify(data)
  });
}

export function deleteUser(userId) {
  return request(`/users/${userId}`, {
    method: 'DELETE'
  });
}

export function listRecipes({ scope, userId } = {}) {
  return request(`/recipes${buildQuery({ scope, userId })}`);
}

export function createRecipe(data) {
  return request('/recipes', {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

export function updateRecipe(recipeId, data) {
  return request(`/recipes/${recipeId}`, {
    method: 'PATCH',
    body: JSON.stringify(data)
  });
}

export function deleteRecipe(recipeId) {
  return request(`/recipes/${recipeId}`, {
    method: 'DELETE'
  });
}

export function listGroups({ ownerId } = {}) {
  return request(`/groups${buildQuery({ ownerId })}`);
}

export function createGroup(data) {
  return request('/groups', {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

export function updateGroup(groupId, data) {
  return request(`/groups/${groupId}`, {
    method: 'PATCH',
    body: JSON.stringify(data)
  });
}

export function deleteGroup(groupId) {
  return request(`/groups/${groupId}`, {
    method: 'DELETE'
  });
}

export function addRecipeToGroup(groupId, recipeId) {
  return request(`/groups/${groupId}/recipes`, {
    method: 'POST',
    body: JSON.stringify({ recipeId })
  });
}

export function removeRecipeFromGroup(groupId, recipeId) {
  return request(`/groups/${groupId}/recipes/${recipeId}`, {
    method: 'DELETE'
  });
}

