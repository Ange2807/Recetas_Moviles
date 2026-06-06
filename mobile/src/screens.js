import React, { useState } from 'react';
import { Alert, FlatList, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './styles';
import { COLORS, initialsFromName } from './theme';
import { BackHeader, ChoiceButton, DangerButton, EmptyState, Field, MetaChip, PrimaryButton, SecondaryButton, SectionTitle, StatCard } from './components';

export function AuthScreen({ authMode, onToggleMode, onSubmit, loading }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showFullName, setShowFullName] = useState(false);
  const [showFullEmail, setShowFullEmail] = useState(false);

  const namePreview = form.name.length > 15 && !showFullName ? `${form.name.slice(0, 15)}...` : form.name;
  const emailPreview = form.email.length > 15 && !showFullEmail ? `${form.email.slice(0, 15)}...` : form.email;

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.fullFlex}>
      <ScrollView contentContainerStyle={styles.authContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.authBrand}>
          <View style={styles.brandLogoCircle}>
            <MaterialCommunityIcons name="chef-hat" size={46} color={COLORS.card} />
          </View>
          <Text style={styles.brandTitle}>Recipe Haven</Text>
          <Text style={styles.brandText}>Organiza recetas, grupos y perfil en una sola app pensada para Expo Go.</Text>
        </View>

        <View style={styles.card}>
          {authMode === 'register' && (
            <>
              <Field
                label="Nombre completo"
                value={form.name}
                onChangeText={(name) => {
                  setForm((current) => ({ ...current, name }));
                  if (name.length <= 15) setShowFullName(false);
                }}
                placeholder="Ej. Adrián Valenzuela"
                maxLength={50}
              />
              {form.name.length > 15 ? (
                <View style={styles.rowBetween}>
                  <Text style={styles.helperText}>Nombre: {namePreview}</Text>
                  <Pressable onPress={() => setShowFullName((current) => !current)}>
                    <Text style={styles.linkText}>{showFullName ? 'Ver menos' : 'Ver más'}</Text>
                  </Pressable>
                </View>
              ) : null}
            </>
          )}
          <Field
            label="Usuario o correo"
            value={form.email}
            onChangeText={(email) => {
              setForm((current) => ({ ...current, email }));
              if (email.length <= 15) setShowFullEmail(false);
            }}
            placeholder="usuario@dominio.com"
            keyboardType="email-address"
            autoCapitalize="none"
            maxLength={50}
          />
          {form.email.length > 15 ? (
            <View style={styles.rowBetween}>
              <Text style={styles.helperText}>Usuario/Email: {emailPreview}</Text>
              <Pressable onPress={() => setShowFullEmail((current) => !current)}>
                <Text style={styles.linkText}>{showFullEmail ? 'Ver menos' : 'Ver más'}</Text>
              </Pressable>
            </View>
          ) : null}
          <Field
            label="Contraseña"
            value={form.password}
            onChangeText={(password) => setForm((current) => ({ ...current, password }))}
            placeholder="Mínimo 8 caracteres"
            secureTextEntry
            maxLength={50}
          />

          <PrimaryButton
            label={authMode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
            onPress={() => onSubmit(form)}
            loading={loading}
          />

          <Pressable onPress={() => onToggleMode(authMode === 'login' ? 'register' : 'login')}>
            <Text style={styles.linkText}>{authMode === 'login' ? 'No tienes cuenta? Regístrate' : 'Ya tienes cuenta? Inicia sesión'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function RecipeListScreen({ title, subtitle, recipes, onSelectRecipe, onCreateRecipe, loading, emptyText }) {
  return (
    <View style={styles.screenContainer}>
      <View style={styles.pageHeader}>
        <View>
          <Text style={styles.pageTitle}>{title}</Text>
          <Text style={styles.pageSubtitle}>{subtitle}</Text>
        </View>
        <PrimaryButton label="Nueva" onPress={onCreateRecipe} compact />
      </View>

      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        refreshing={loading}
        contentContainerStyle={recipes.length ? styles.listContent : styles.emptyContent}
        ListEmptyComponent={<EmptyState icon="book-open-page-variant-outline" text={emptyText} />}
        renderItem={({ item }) => (
          <Pressable style={styles.recipeCard} onPress={() => onSelectRecipe(item)}>
            <Text style={styles.recipeTitle} numberOfLines={1} ellipsizeMode="tail">
              {item.title}
            </Text>
            <Text style={styles.recipeDescription} numberOfLines={2}>
              {item.description}
            </Text>
            <View style={styles.recipeMetaRow}>
              <MetaChip icon="account" label={item.scope === 'personal' ? 'Personal' : 'General'} />
              <MetaChip icon="layers-outline" label={`${(item.groupIds || []).length} grupos`} />
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

export function GroupsScreen({ groups, onSelectGroup, onCreateGroup, loading }) {
  return (
    <View style={styles.screenContainer}>
      <View style={styles.pageHeader}>
        <View>
          <Text style={styles.pageTitle}>Grupos</Text>
          <Text style={styles.pageSubtitle}>Crea, edita y organiza tus recetas por colecciones.</Text>
        </View>
        <PrimaryButton label="Nuevo" onPress={onCreateGroup} compact />
      </View>

      <FlatList
        data={groups}
        keyExtractor={(item) => item.id}
        refreshing={loading}
        contentContainerStyle={groups.length ? styles.listContent : styles.emptyContent}
        ListEmptyComponent={<EmptyState icon="account-group-outline" text="Todavía no has creado grupos." />}
        renderItem={({ item }) => (
          <Pressable style={styles.groupCard} onPress={() => onSelectGroup(item)}>
            <Text style={styles.groupName}>{item.name}</Text>
            <Text style={styles.groupDescription} numberOfLines={2}>
              {item.description || 'Sin descripción.'}
            </Text>
            <Text style={styles.groupCount}>{(item.recipes || []).length} recetas dentro</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

export function ProfileScreen({ user, recipesCount, groupsCount, onEditProfile, onDeleteAccount, onLogout, loading }) {
  return (
    <ScrollView contentContainerStyle={styles.screenContainer}>
      <Text style={styles.pageTitle}>Perfil</Text>
      <Text style={styles.pageSubtitle}>Gestiona tu cuenta, tus datos y tu biblioteca personal.</Text>

      <View style={styles.profileHero}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{initialsFromName(user.name)}</Text>
        </View>
        <Text style={styles.profileName}>{user.name}</Text>
        <Text style={styles.profileEmail}>{user.email}</Text>
        <Text style={styles.profileBio}>{user.bio || 'Sin biografía por ahora.'}</Text>
      </View>

      <View style={styles.statsRow}>
        <StatCard label="Recetas" value={String(recipesCount)} />
        <StatCard label="Grupos" value={String(groupsCount)} />
      </View>

      <PrimaryButton label="Editar perfil" onPress={onEditProfile} loading={loading} />
      <SecondaryButton label="Cerrar sesión" onPress={onLogout} />
      <DangerButton label="Borrar cuenta" onPress={onDeleteAccount} />
    </ScrollView>
  );
}

export function RecipeDetailScreen({ recipe, onBack, onEdit, onDelete, onOpenGroup }) {
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [expandedSteps, setExpandedSteps] = useState({});

  const toggleStep = (index) => {
    setExpandedSteps((current) => ({ ...current, [index]: !current[index] }));
  };

  const descriptionText = recipe.description || '';
  const descriptionIsLong = descriptionText.length > 50;
  const displayedDescription = descriptionIsLong && !showFullDescription ? `${descriptionText.slice(0, 50)}...` : descriptionText;

  return (
    <ScrollView style={styles.fullFlex} contentContainerStyle={styles.detailContainer}>
      <BackHeader title="Receta" onBack={onBack} onEdit={onEdit} onDelete={onDelete} />
      <Text style={styles.detailTitle}>{recipe.title}</Text>
      <Pressable onPress={() => descriptionIsLong && setShowFullDescription((current) => !current)}>
        <Text style={styles.detailDescription}>{displayedDescription}</Text>
      </Pressable>
      {descriptionIsLong ? (
        <Pressable onPress={() => setShowFullDescription((current) => !current)}>
          <Text style={styles.expandHint}>{showFullDescription ? 'Mostrar menos' : 'Mostrar más'}</Text>
        </Pressable>
      ) : null}

      <SectionTitle title="Grupos" />
      <View style={styles.chipWrap}>
        {(recipe.groups || []).length ? (
          recipe.groups.map((group) => (
            <Pressable key={group.id} onPress={() => onOpenGroup(group)} style={styles.chip}>
              <Text style={styles.chipText}>{group.name}</Text>
            </Pressable>
          ))
        ) : (
          <Text style={styles.helperText}>Esta receta todavía no está asociada a ningún grupo.</Text>
        )}
      </View>

      <SectionTitle title="Ingredientes" />
      <View style={styles.stack}>
        {(recipe.ingredients || []).map((ingredient, index) => (
          <View key={`${ingredient.name}-${index}`} style={styles.rowBetween}>
            <Text style={styles.itemText}>{ingredient.name}</Text>
            <Text style={styles.itemAmount}>
              {ingredient.amount}
              {ingredient.unit ? ` ${ingredient.unit}` : ''}
            </Text>
          </View>
        ))}
      </View>

      <SectionTitle title="Pasos" />
      <View style={styles.stack}>
        {(recipe.steps || []).map((step, index) => {
          const text = step || '';
          const isLong = text.length > 50;
          const showFull = expandedSteps[index];
          const displayedStep = isLong && !showFull ? `${text.slice(0, 50)}...` : text;

          return (
            <View key={`${step}-${index}`} style={styles.stepBlock}>
              <Text style={styles.stepIndex}>{String(index + 1).padStart(2, '0')}</Text>
              <View style={styles.stepTextBlock}>
                <Pressable onPress={() => isLong && toggleStep(index)}>
                  <Text style={styles.stepText}>{displayedStep}</Text>
                </Pressable>
                {isLong ? (
                  <Pressable onPress={() => toggleStep(index)}>
                    <Text style={styles.expandHint}>{showFull ? 'Mostrar menos' : 'Mostrar más'}</Text>
                  </Pressable>
                ) : null}
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

export function RecipeFormScreen({ value, groups, selectedRecipe, onBack, onChange, onSave, onAddIngredient, onRemoveIngredient, onAddStep, onRemoveStep }) {
  const [unitMenuIndex, setUnitMenuIndex] = useState(null);
  const units = ['g', 'kg', 'ml', 'l', 'cucharada', 'cucharadita', 'pisca', 'taza', 'und'];

  const setValue = (patch) => onChange((current) => ({ ...current, ...patch }));


  const setIngredientUnit = (index, unit) => {
    onChange((current) => ({
      ...current,
      ingredients: current.ingredients.map((ingredient, currentIndex) =>
        currentIndex === index ? { ...ingredient, unit } : ingredient
      )
    }));
    setUnitMenuIndex(null);
  };

  const toggleGroup = (groupId) => {
    onChange((current) => {
      const hasGroup = current.groupIds.includes(groupId);
      return {
        ...current,
        groupIds: hasGroup ? current.groupIds.filter((currentId) => currentId !== groupId) : [...current.groupIds, groupId]
      };
    });
  };

  const updateIngredient = (index, patch) => {
    onChange((current) => ({
      ...current,
      ingredients: current.ingredients.map((ingredient, currentIndex) => (currentIndex === index ? { ...ingredient, ...patch } : ingredient))
    }));
  };

  const updateStep = (index, text) => {
    onChange((current) => ({
      ...current,
      steps: current.steps.map((step, currentIndex) => (currentIndex === index ? text : step))
    }));
  };

  return (
    <KeyboardAvoidingView
      style={styles.fullFlex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 110}
    >
      <ScrollView contentContainerStyle={styles.formContainer} keyboardShouldPersistTaps="always">
        <BackHeader title={selectedRecipe ? 'Editar receta' : 'Nueva receta'} onBack={onBack} onEdit={null} onDelete={null} showActions={false} />

        <Field label="Título de la receta" value={value.title} onChangeText={(title) => setValue({ title })} placeholder="Paella Valenciana" maxLength={50} />
        <Field label="Descripción" value={value.description} onChangeText={(description) => setValue({ description })} placeholder="Describe tu receta" multiline maxLength={250} />

      <Text style={styles.sectionLabel}>Tipo de receta</Text>
      <View style={styles.choiceRow}>
        <ChoiceButton label="General" active={value.scope === 'general'} onPress={() => setValue({ scope: 'general' })} />
        <ChoiceButton label="Personal" active={value.scope === 'personal'} onPress={() => setValue({ scope: 'personal' })} />
      </View>

      <SectionTitle title="Grupos" />
      <View style={styles.choiceGrid}>
        {groups.map((group) => (
          <ChoiceButton
            key={group.id}
            label={group.name}
            active={value.groupIds.includes(group.id)}
            onPress={() => toggleGroup(group.id)}
            multiLine
          />
        ))}
      </View>

      <SectionTitle title="Ingredientes" actionLabel="Añadir" onAction={onAddIngredient} />
      {value.ingredients.map((ingredient, index) => (
        <View key={ingredient.id || `ingredient-${index}`} style={styles.entryCard}>
          <View style={styles.entryRow}>
            <View style={styles.flexGrow}>
              <Field
                label="Ingrediente"
                value={ingredient.name}
                onChangeText={(name) => updateIngredient(index, { name: name.slice(0, 50) })}
                placeholder="Arroz"
                maxLength={50}
              />
            </View>
            <View style={styles.amountField}>
              <Field
                label="Cantidad"
                value={ingredient.amount}
                onChangeText={(amount) => updateIngredient(index, { amount: amount.replace(/[^0-9.,]/g, '') })}
                placeholder="400"
                keyboardType="numeric"
                maxLength={10}
              />
            </View>
          </View>
          <View style={styles.unitRow}>
            <Text style={styles.unitLabel}>Unidad</Text>
            <Pressable onPress={() => setUnitMenuIndex(unitMenuIndex === index ? null : index)} style={styles.unitSelect}>
              <Text style={styles.unitSelectText}>{ingredient.unit || 'Seleccionar unidad'}</Text>
            </Pressable>
          </View>
          {unitMenuIndex === index ? (
            <View style={styles.unitOptions}>
              {units.map((unit) => (
                <Pressable
                  key={unit}
                  onPress={() => setIngredientUnit(index, unit)}
                  style={[styles.unitOption, ingredient.unit === unit && styles.unitOptionActive]}
                >
                  <Text style={[styles.unitOptionText, ingredient.unit === unit && styles.unitOptionTextActive]}>{unit}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}
          <Pressable onPress={() => onRemoveIngredient(index)} style={styles.inlineAction}>
            <Text style={styles.inlineActionText}>Eliminar ingrediente</Text>
          </Pressable>
        </View>
      ))}

      <SectionTitle title="Pasos" actionLabel="Añadir" onAction={onAddStep} />
      {value.steps.map((step, index) => (
        <View key={`step-${index}`} style={styles.entryCard}>
          <Text style={styles.stepLabel}>Paso {index + 1}</Text>
          <TextInput
            value={step}
            onChangeText={(text) => updateStep(index, text)}
            placeholder="Escribe el paso de preparación"
            placeholderTextColor={COLORS.muted}
            multiline
            maxLength={250}
            style={[styles.input, styles.textArea]}
          />
          <Pressable onPress={() => onRemoveStep(index)} style={styles.inlineAction}>
            <Text style={styles.inlineActionText}>Eliminar paso</Text>
          </Pressable>
        </View>
      ))}

      <PrimaryButton label={selectedRecipe ? 'Guardar cambios' : 'Crear receta'} onPress={onSave} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function GroupDetailScreen({ group, onBack, onEdit, onDelete, onSelectRecipe, onRemoveRecipe }) {
  const [showFullDescription, setShowFullDescription] = useState(false);
  const descriptionText = group.description || 'Sin descripción.';
  const descriptionIsLong = descriptionText.length > 50;
  const displayedDescription = descriptionIsLong && !showFullDescription ? `${descriptionText.slice(0, 50)}...` : descriptionText;

  return (
    <ScrollView contentContainerStyle={styles.detailContainer}>
      <BackHeader title="Grupo" onBack={onBack} onEdit={onEdit} onDelete={onDelete} />
      <Text style={styles.detailTitle}>{group.name}</Text>
      <Pressable onPress={() => descriptionIsLong && setShowFullDescription((current) => !current)}>
        <Text style={styles.detailDescription}>{displayedDescription}</Text>
      </Pressable>
      {descriptionIsLong ? (
        <Pressable onPress={() => setShowFullDescription((current) => !current)}>
          <Text style={styles.expandHint}>{showFullDescription ? 'Mostrar menos' : 'Mostrar más'}</Text>
        </Pressable>
      ) : null}

      <SectionTitle title="Recetas asociadas" />
      {(group.recipes || []).length ? (
        group.recipes.map((recipe) => (
          <View key={recipe.id} style={styles.groupRecipeRow}>
            <Pressable onPress={() => onSelectRecipe(recipe)} style={styles.flexGrow}>
              <Text style={styles.itemText}>{recipe.title}</Text>
              <Text style={styles.helperText}>{recipe.description}</Text>
            </Pressable>
            {onRemoveRecipe ? (
              <Pressable onPress={() => onRemoveRecipe(group.id, recipe.id)} style={styles.smallAction}>
                <Text style={styles.smallActionText}>Quitar</Text>
              </Pressable>
            ) : null}
          </View>
        ))
      ) : (
        <EmptyState icon="playlist-remove" text="Aún no hay recetas dentro de este grupo." />
      )}
    </ScrollView>
  );
}

export function GroupFormScreen({ value, selectedGroup, onBack, onChange, onSave }) {
  return (
    <KeyboardAvoidingView
      style={styles.fullFlex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 110}
    >
      <ScrollView contentContainerStyle={styles.formContainer} keyboardShouldPersistTaps="handled">
        <BackHeader title={selectedGroup ? 'Editar grupo' : 'Nuevo grupo'} onBack={onBack} onEdit={null} onDelete={null} showActions={false} />
      <Field label="Nombre del grupo" value={value.name} onChangeText={(name) => onChange((current) => ({ ...current, name }))} placeholder="Cenas de Gala" />
      <Field
        label="Descripción"
        value={value.description}
        onChangeText={(description) => onChange((current) => ({ ...current, description: description.slice(0, 250) }))}
        placeholder="Describe qué tipo de recetas reúne este grupo"
        multiline
        maxLength={250}
      />
      <PrimaryButton label={selectedGroup ? 'Guardar grupo' : 'Crear grupo'} onPress={onSave} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function ProfileEditScreen({ value, onBack, onChange, onSave }) {
  return (
    <KeyboardAvoidingView
      style={styles.fullFlex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 110}
    >
      <ScrollView contentContainerStyle={styles.formContainer} keyboardShouldPersistTaps="handled">
        <BackHeader title="Editar perfil" onBack={onBack} onEdit={null} onDelete={null} showActions={false} />
      <Field label="Nombre completo" value={value.name} onChangeText={(name) => onChange((current) => ({ ...current, name }))} maxLength={50} />
      <Field
        label="Correo electrónico"
        value={value.email}
        onChangeText={(email) => onChange((current) => ({ ...current, email }))}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Field
        label="Biografía"
        value={value.bio}
        onChangeText={(bio) => onChange((current) => ({ ...current, bio }))}
        placeholder="Cuéntanos sobre tu estilo culinario"
        multiline
        maxLength={256}
      />
      <Field
        label="Foto de perfil"
        value={value.avatarUrl}
        onChangeText={(avatarUrl) => onChange((current) => ({ ...current, avatarUrl }))}
        placeholder="https://..."
        autoCapitalize="none"
      />
      <Field
        label="Nueva contraseña"
        value={value.password}
        onChangeText={(password) => onChange((current) => ({ ...current, password }))}
        placeholder="Deja vacío para conservar la actual"
        secureTextEntry
      />
      <PrimaryButton label="Guardar cambios" onPress={onSave} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
