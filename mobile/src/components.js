import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, Text, TextInput, View } from 'react-native';
import { styles } from './styles';
import { COLORS } from './theme';

export function Field({ label, ...inputProps }) {
  return (
    <View style={styles.fieldBlock}>
      {label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={COLORS.muted}
        style={[styles.input, inputProps.multiline && styles.textArea]}
        {...inputProps}
      />
    </View>
  );
}

export function PrimaryButton({ label, onPress, loading, compact }) {
  return (
    <Pressable style={[styles.primaryButton, compact && styles.compactButton, loading && styles.disabledButton]} onPress={onPress}>
      <Text style={styles.primaryButtonText}>{loading ? '...' : label}</Text>
    </Pressable>
  );
}

export function SecondaryButton({ label, onPress }) {
  return (
    <Pressable style={styles.secondaryButton} onPress={onPress}>
      <Text style={styles.secondaryButtonText}>{label}</Text>
    </Pressable>
  );
}

export function DangerButton({ label, onPress }) {
  return (
    <Pressable style={styles.dangerButton} onPress={onPress}>
      <Text style={styles.dangerButtonText}>{label}</Text>
    </Pressable>
  );
}

export function ChoiceButton({ label, active, onPress, multiLine }) {
  return (
    <Pressable style={[styles.choiceButton, active && styles.choiceButtonActive, multiLine && styles.choiceButtonWrap]} onPress={onPress}>
      <Text style={[styles.choiceButtonText, active && styles.choiceButtonTextActive]}>{label}</Text>
    </Pressable>
  );
}

export function MetaChip({ icon, label }) {
  return (
    <View style={styles.metaChip}>
      <MaterialCommunityIcons name={icon} size={15} color={COLORS.accent} />
      <Text style={styles.metaChipText}>{label}</Text>
    </View>
  );
}

export function EmptyState({ icon, text }) {
  return (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons name={icon} size={36} color={COLORS.muted} />
      <Text style={styles.emptyStateText}>{text}</Text>
    </View>
  );
}

export function StatCard({ label, value }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export function SectionTitle({ title, actionLabel, onAction }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {actionLabel && onAction ? (
        <Pressable onPress={onAction}>
          <Text style={styles.sectionAction}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function BackHeader({ title, onBack, onEdit, onDelete, showActions = true }) {
  return (
    <View style={styles.backHeader}>
      <Pressable onPress={onBack} style={styles.iconButton}>
        <MaterialCommunityIcons name="arrow-left" size={26} color={COLORS.text} />
      </Pressable>
      <Text style={styles.backTitle}>{title}</Text>
      {showActions ? (
        <View style={styles.headerActions}>
          {onEdit ? (
            <Pressable onPress={onEdit} style={styles.iconButton}>
              <MaterialCommunityIcons name="pencil-outline" size={22} color={COLORS.accent} />
            </Pressable>
          ) : (
            <View style={styles.iconPlaceholder} />
          )}
          {onDelete ? (
            <Pressable onPress={onDelete} style={styles.iconButton}>
              <MaterialCommunityIcons name="trash-can-outline" size={22} color={COLORS.danger} />
            </Pressable>
          ) : (
            <View style={styles.iconPlaceholder} />
          )}
        </View>
      ) : (
        <View style={styles.iconPlaceholder} />
      )}
    </View>
  );
}

export function BottomTabs({ screen, onChange }) {
  const tabs = [
    { key: 'home', label: 'Inicio', icon: 'home-outline' },
    { key: 'my-recipes', label: 'Mis recetas', icon: 'book-open-page-variant-outline' },
    { key: 'groups', label: 'Grupos', icon: 'account-group-outline' },
    { key: 'profile', label: 'Perfil', icon: 'account-circle-outline' }
  ];

  return (
    <View style={styles.tabsBar}>
      {tabs.map((tab) => {
        const active = screen === tab.key;
        return (
          <Pressable key={tab.key} style={styles.tabButton} onPress={() => onChange(tab.key)}>
            <MaterialCommunityIcons name={tab.icon} size={24} color={active ? COLORS.accent : COLORS.muted} />
            <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
