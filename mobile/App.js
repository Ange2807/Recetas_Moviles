import 'react-native-url-polyfill/auto';
import React, { useEffect, useMemo, useState } from 'react';
import { Alert, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  createGroup,
  createRecipe,
  deleteGroup,
  deleteRecipe,
  deleteUser,
  listGroups,
  listRecipes,
  loginUser,
  registerUser,
  removeRecipeFromGroup,
  updateGroup,
  updateRecipe,
  updateUser
} from './src/api';
import { BottomTabs } from './src/components';
import {
  AuthScreen,
  GroupDetailScreen,
  GroupFormScreen,
  GroupsScreen,
  ProfileEditScreen,
  ProfileScreen,
  RecipeDetailScreen,
  RecipeFormScreen,
  RecipeListScreen
} from './src/screens';
import { SCREEN, sortByName, sortByTitle } from './src/theme';
import { styles } from './src/styles';

const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const createIngredient = (override = {}) => ({
  id: generateId(),
  name: '',
  amount: '',
  unit: '',
  ...override
});

const emptyRecipe = (ownerId = '', groups = []) => ({
  title: '',
  description: '',
  scope: 'general',
  groupIds: [],
  ingredients: [createIngredient()],
  steps: [''],
  ownerId,
  availableGroups: groups
});

const emptyGroup = (ownerId = '') => ({
  name: '',
  description: '',
  ownerId
});

const emptyProfile = (user = null) => ({
  name: user?.name || '',
  email: user?.email || '',
  bio: user?.bio || '',
  avatarUrl: user?.avatarUrl || '',
  password: ''
});

function App() {
  const [screen, setScreen] = useState(SCREEN.AUTH);
  const [authMode, setAuthMode] = useState('login');
  const [user, setUser] = useState(null);
  const [generalRecipes, setGeneralRecipes] = useState([]);
  const [personalRecipes, setPersonalRecipes] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [recipeForm, setRecipeForm] = useState(null);
  const [groupForm, setGroupForm] = useState(null);
  const [profileForm, setProfileForm] = useState(null);
  const [returnScreen, setReturnScreen] = useState(SCREEN.HOME);

  const refreshData = async (currentUser) => {
    if (!currentUser) {
      setGeneralRecipes([]);
      setPersonalRecipes([]);
      setGroups([]);
      return;
    }

    setLoading(true);
    try {
      const [generalPayload, personalPayload, groupsPayload] = await Promise.all([
        listRecipes({ scope: 'general' }),
        listRecipes({ scope: 'personal', userId: currentUser.id }),
        listGroups({ ownerId: currentUser.id })
      ]);

      setGeneralRecipes(sortByTitle(generalPayload.recipes || []));
      setPersonalRecipes(sortByTitle(personalPayload.recipes || []));
      setGroups(sortByName(groupsPayload.groups || []));
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      refreshData(user);
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      return undefined;
    }

    const interval = setInterval(async () => {
      try {
        const [generalPayload, personalPayload, groupsPayload] = await Promise.all([
          listRecipes({ scope: 'general' }),
          listRecipes({ scope: 'personal', userId: user.id }),
          listGroups({ ownerId: user.id })
        ]);

        setGeneralRecipes(sortByTitle(generalPayload.recipes || []));
        setPersonalRecipes(sortByTitle(personalPayload.recipes || []));
        setGroups(sortByName(groupsPayload.groups || []));
      } catch (error) {
        console.warn('Auto refresh failed:', error.message || error);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [user]);

  const allVisibleGroups = useMemo(() => groups, [groups]);

  const openRecipeDetail = (recipe, originScreen = screen) => {
    if (recipe?.scope === 'personal' && recipe?.ownerId !== user?.id) {
      Alert.alert('Permisos', 'Esta receta es privada y sólo el autor puede verla.');
      return;
    }

    setSelectedRecipe(recipe);
    setReturnScreen(originScreen);
    setScreen(SCREEN.RECIPE_DETAIL);
  };

  const canEditRecipe = (recipe) => recipe?.ownerId === user?.id;
  const canEditGroup = (group) => group?.ownerId === user?.id;

  const openRecipeForm = (recipe = null, originScreen = screen) => {
    if (recipe && recipe.ownerId !== user?.id) {
      Alert.alert('Permisos', 'No puedes editar esta receta porque no eres el autor.');
      return;
    }

    setSelectedRecipe(recipe);
    setRecipeForm(
      recipe
        ? {
            title: recipe.title || '',
            description: recipe.description || '',
            scope: recipe.scope || 'general',
            groupIds: recipe.groupIds || [],
            ingredients: (recipe.ingredients || []).length
              ? recipe.ingredients.map((ingredient) => createIngredient({ name: ingredient.name || '', amount: ingredient.amount || '', unit: ingredient.unit || '' }))
              : [createIngredient()],
            steps: (recipe.steps || []).length ? [...recipe.steps] : [''],
            ownerId: recipe.ownerId,
            availableGroups: allVisibleGroups
          }
        : emptyRecipe(user?.id || '', allVisibleGroups)
    );
    setReturnScreen(originScreen);
    setScreen(SCREEN.RECIPE_FORM);
  };

  const openGroupDetail = (group, originScreen = SCREEN.GROUPS) => {
    if (group?.ownerId !== user?.id) {
      Alert.alert('Permisos', 'Sólo el creador del grupo puede verlo.');
      return;
    }

    setSelectedGroup(group);
    setReturnScreen(originScreen);
    setScreen(SCREEN.GROUP_DETAIL);
  };

  const openGroupForm = (group = null, originScreen = SCREEN.GROUPS) => {
    setSelectedGroup(group);
    setGroupForm(group ? { name: group.name || '', description: group.description || '', ownerId: group.ownerId } : emptyGroup(user?.id || ''));
    setReturnScreen(originScreen);
    setScreen(SCREEN.GROUP_FORM);
  };

  const openProfileEdit = () => {
    setProfileForm(emptyProfile(user));
    setReturnScreen(SCREEN.PROFILE);
    setScreen(SCREEN.PROFILE_EDIT);
  };

  const handleAuth = async (values) => {
    if (authMode === 'register') {
      if (!values.name?.trim()) {
        Alert.alert('Acceso', 'El nombre completo es obligatorio.');
        return;
      }
      if (values.name.trim().length > 50) {
        Alert.alert('Acceso', 'El nombre completo no puede tener más de 50 caracteres.');
        return;
      }
    }

    if (!values.email?.trim()) {
      Alert.alert('Acceso', 'Usuario o correo es obligatorio.');
      return;
    }

    if (values.email.trim().length > 50) {
      Alert.alert('Acceso', 'Usuario o correo no puede tener más de 50 caracteres.');
      return;
    }

    if (!values.password?.trim()) {
      Alert.alert('Acceso', 'La contraseña es obligatoria.');
      return;
    }

    if (values.password.trim().length > 50) {
      Alert.alert('Acceso', 'La contraseña no puede tener más de 50 caracteres.');
      return;
    }

    setLoading(true);
    try {
      const payload = authMode === 'login' ? await loginUser(values) : await registerUser(values);
      setUser(payload.user);
      setScreen(SCREEN.HOME);
      setAuthMode('login');
    } catch (error) {
      Alert.alert('Acceso', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRecipe = async () => {
    if (!recipeForm?.title.trim()) {
      Alert.alert('Recetas', 'El título de la receta es obligatorio.');
      return;
    }

    if (recipeForm.title.trim().length > 50) {
      Alert.alert('Recetas', 'El título de la receta no puede tener más de 50 caracteres.');
      return;
    }

    if ((recipeForm.description || '').trim().length > 250) {
      Alert.alert('Recetas', 'La descripción no puede tener más de 250 caracteres.');
      return;
    }

    const longStep = (recipeForm.steps || []).find((step) => (step || '').trim().length > 250);
    if (longStep) {
      Alert.alert('Recetas', 'Cada paso no puede tener más de 250 caracteres.');
      return;
    }

    const invalidAmount = (recipeForm.ingredients || []).find((ingredient) => {
      const amountText = (ingredient.amount || '').trim();
      if (!amountText) return false;
      const normalizedAmount = amountText.replace(',', '.');
      const value = Number(normalizedAmount);
      return Number.isFinite(value) && value > 1000;
    });

    if (invalidAmount) {
      Alert.alert('Recetas', 'La cantidad de cada ingrediente no puede ser mayor a 1000.');
      return;
    }

    const payload = {
      title: recipeForm.title,
      description: recipeForm.description,
      scope: recipeForm.scope,
      ownerId: user.id,
      groupIds: recipeForm.groupIds,
      ingredients: recipeForm.ingredients
        .filter((item) => item.name.trim())
        .map((item) => ({
          name: item.name,
          amount: item.amount,
          unit: item.unit || ''
        })),
      steps: recipeForm.steps.filter((step) => step.trim())
    };

    setLoading(true);
    try {
      if (selectedRecipe?.id) {
        await updateRecipe(selectedRecipe.id, payload);
      } else {
        await createRecipe(payload);
      }

      await refreshData(user);
      setScreen(returnScreen);
      setSelectedRecipe(null);
      setRecipeForm(null);
    } catch (error) {
      Alert.alert('Recetas', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveGroup = async () => {
    if (!groupForm?.name.trim()) {
      Alert.alert('Grupos', 'El nombre del grupo es obligatorio.');
      return;
    }

    if ((groupForm.description || '').trim().length > 250) {
      Alert.alert('Grupos', 'La descripción del grupo no puede tener más de 250 caracteres.');
      return;
    }

    setLoading(true);
    try {
      if (selectedGroup?.id) {
        await updateGroup(selectedGroup.id, groupForm);
      } else {
        await createGroup({ ...groupForm, ownerId: user.id });
      }

      await refreshData(user);
      setScreen(returnScreen);
      setSelectedGroup(null);
      setGroupForm(null);
    } catch (error) {
      Alert.alert('Grupos', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!profileForm?.name.trim() || !profileForm?.email.trim()) {
      Alert.alert('Perfil', 'Nombre y correo son obligatorios.');
      return;
    }

    if (profileForm.name.trim().length > 50) {
      Alert.alert('Perfil', 'El nombre no puede tener más de 50 caracteres.');
      return;
    }

    if ((profileForm.bio || '').trim().length > 256) {
      Alert.alert('Perfil', 'La biografía no puede tener más de 256 caracteres.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: profileForm.name,
        email: profileForm.email,
        bio: profileForm.bio,
        avatarUrl: profileForm.avatarUrl
      };

      if (profileForm.password.trim()) {
        payload.password = profileForm.password;
      }

      const response = await updateUser(user.id, payload);
      setUser(response.user);
      await refreshData(response.user);
      setScreen(SCREEN.PROFILE);
      setProfileForm(null);
    } catch (error) {
      Alert.alert('Perfil', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRecipe = (recipe) => {
    if (recipe?.ownerId !== user?.id) {
      Alert.alert('Permisos', 'No puedes eliminar una receta que no creaste.');
      return;
    }

    Alert.alert('Eliminar receta', 'La receta se borrará de forma permanente.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          setLoading(true);
          try {
            await deleteRecipe(recipe.id);
            await refreshData(user);
            setScreen(returnScreen);
            setSelectedRecipe(null);
          } catch (error) {
            Alert.alert('Recetas', error.message);
          } finally {
            setLoading(false);
          }
        }
      }
    ]);
  };

  const handleDeleteGroup = (group) => {
    if (group?.ownerId !== user?.id) {
      Alert.alert('Permisos', 'No puedes eliminar un grupo que no creaste.');
      return;
    }

    Alert.alert('Eliminar grupo', 'Si eliminas este grupo, las recetas quedarán sin esa asociación.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          setLoading(true);
          try {
            await deleteGroup(group.id);
            await refreshData(user);
            setScreen(SCREEN.GROUPS);
            setSelectedGroup(null);
          } catch (error) {
            Alert.alert('Grupos', error.message);
          } finally {
            setLoading(false);
          }
        }
      }
    ]);
  };

  const handleRemoveRecipeFromGroup = async (groupId, recipeId) => {
    setLoading(true);
    try {
      await removeRecipeFromGroup(groupId, recipeId);
      await refreshData(user);
      const payload = await listGroups({ ownerId: user.id });
      const freshGroup = (payload.groups || []).find((group) => group.id === groupId);
      setSelectedGroup(freshGroup || null);
    } catch (error) {
      Alert.alert('Grupos', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert('Borrar cuenta', 'Esta acción eliminará tu perfil, tus grupos y tus recetas creadas.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          setLoading(true);
          try {
            await deleteUser(user.id);
            setUser(null);
            setGeneralRecipes([]);
            setPersonalRecipes([]);
            setGroups([]);
            setScreen(SCREEN.AUTH);
          } catch (error) {
            Alert.alert('Perfil', error.message);
          } finally {
            setLoading(false);
          }
        }
      }
    ]);
  };

  const enqueueIngredientRow = () => {
    setRecipeForm((current) => ({
      ...current,
      ingredients: [...current.ingredients, createIngredient()]
    }));
  };

  const removeIngredientRow = (index) => {
    setRecipeForm((current) => ({
      ...current,
      ingredients: current.ingredients.length <= 1 ? current.ingredients : current.ingredients.filter((_, itemIndex) => itemIndex !== index)
    }));
  };

  const enqueueStepRow = () => {
    setRecipeForm((current) => ({
      ...current,
      steps: [...current.steps, '']
    }));
  };

  const removeStepRow = (index) => {
    setRecipeForm((current) => ({
      ...current,
      steps: current.steps.length <= 1 ? current.steps : current.steps.filter((_, itemIndex) => itemIndex !== index)
    }));
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        <AuthScreen authMode={authMode} onToggleMode={setAuthMode} onSubmit={handleAuth} loading={loading} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.shell}>
        {screen === SCREEN.HOME && (
          <RecipeListScreen
            title="Para ti"
            subtitle="Recetas generales ordenadas alfabéticamente"
            recipes={generalRecipes}
            onSelectRecipe={(recipe) => openRecipeDetail(recipe, SCREEN.HOME)}
            onCreateRecipe={() => openRecipeForm(null, SCREEN.HOME)}
            loading={loading}
            emptyText="No hay recetas generales todavía."
          />
        )}

        {screen === SCREEN.MY_RECIPES && (
          <RecipeListScreen
            title="Mis recetas"
            subtitle="Tu colección personal y tus recetas privadas"
            recipes={personalRecipes}
            onSelectRecipe={(recipe) => openRecipeDetail(recipe, SCREEN.MY_RECIPES)}
            onCreateRecipe={() => openRecipeForm(null, SCREEN.MY_RECIPES)}
            loading={loading}
            emptyText="Todavía no tienes recetas personales."
          />
        )}

        {screen === SCREEN.GROUPS && (
          <GroupsScreen
            groups={groups}
            onSelectGroup={(group) => openGroupDetail(group, SCREEN.GROUPS)}
            onCreateGroup={() => openGroupForm(null, SCREEN.GROUPS)}
            loading={loading}
          />
        )}

        {screen === SCREEN.PROFILE && (
          <ProfileScreen
            user={user}
            recipesCount={personalRecipes.length}
            groupsCount={groups.length}
            onEditProfile={openProfileEdit}
            onDeleteAccount={handleDeleteAccount}
            onLogout={() => {
              setUser(null);
              setScreen(SCREEN.AUTH);
            }}
            loading={loading}
          />
        )}

        {screen === SCREEN.RECIPE_DETAIL && selectedRecipe && (
          <RecipeDetailScreen
            recipe={selectedRecipe}
            onBack={() => setScreen(returnScreen)}
            onEdit={canEditRecipe(selectedRecipe) ? () => openRecipeForm(selectedRecipe, returnScreen) : null}
            onDelete={canEditRecipe(selectedRecipe) ? () => handleDeleteRecipe(selectedRecipe) : null}
            onOpenGroup={(group) => openGroupDetail(group, SCREEN.RECIPE_DETAIL)}
          />
        )}

        {screen === SCREEN.RECIPE_FORM && recipeForm && (
          <RecipeFormScreen
            value={recipeForm}
            groups={allVisibleGroups}
            selectedRecipe={selectedRecipe}
            onBack={() => setScreen(returnScreen)}
            onChange={setRecipeForm}
            onSave={handleSaveRecipe}
            onAddIngredient={enqueueIngredientRow}
            onRemoveIngredient={removeIngredientRow}
            onAddStep={enqueueStepRow}
            onRemoveStep={removeStepRow}
            loading={loading}
          />
        )}

        {screen === SCREEN.GROUP_DETAIL && selectedGroup && (
          <GroupDetailScreen
            group={selectedGroup}
            onBack={() => setScreen(returnScreen)}
            onEdit={canEditGroup(selectedGroup) ? () => openGroupForm(selectedGroup, returnScreen) : null}
            onDelete={canEditGroup(selectedGroup) ? () => handleDeleteGroup(selectedGroup) : null}
            onSelectRecipe={(recipe) => openRecipeDetail(recipe, SCREEN.GROUP_DETAIL)}
            onRemoveRecipe={canEditGroup(selectedGroup) ? handleRemoveRecipeFromGroup : null}
            loading={loading}
          />
        )}

        {screen === SCREEN.GROUP_FORM && groupForm && (
          <GroupFormScreen
            value={groupForm}
            selectedGroup={selectedGroup}
            onBack={() => setScreen(returnScreen)}
            onChange={setGroupForm}
            onSave={handleSaveGroup}
            loading={loading}
          />
        )}

        {screen === SCREEN.PROFILE_EDIT && profileForm && (
          <ProfileEditScreen
            value={profileForm}
            onBack={() => setScreen(SCREEN.PROFILE)}
            onChange={setProfileForm}
            onSave={handleSaveProfile}
            loading={loading}
          />
        )}

        <BottomTabs screen={screen} onChange={setScreen} />
      </SafeAreaView>
    </SafeAreaView>
  );
}

export default App;
