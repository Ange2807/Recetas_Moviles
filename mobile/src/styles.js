import { StyleSheet } from 'react-native';
import { COLORS } from './theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg
  },
  fullFlex: {
    flex: 1
  },
  shell: {
    flex: 1,
    backgroundColor: COLORS.bg
  },
  authContainer: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
    gap: 18
  },
  authBrand: {
    alignItems: 'center',
    gap: 16,
    marginBottom: 8
  },
  brandLogoCircle: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center'
  },
  brandBadge: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start'
  },
  brandTitle: {
    fontSize: 36,
    lineHeight: 40,
    fontWeight: '900',
    color: COLORS.text
  },
  brandText: {
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.muted,
    maxWidth: 360
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3
  },
  fieldBlock: {
    gap: 8
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardSoft,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: COLORS.text
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top'
  },
  linkText: {
    color: COLORS.accent,
    textAlign: 'center',
    fontWeight: '700'
  },
  screenContainer: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 32,
    paddingBottom: 140,
    gap: 18
  },
  pageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12
  },
  pageTitle: {
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '900',
    color: COLORS.text
  },
  pageSubtitle: {
    marginTop: 4,
    fontSize: 15,
    color: COLORS.muted,
    maxWidth: 270
  },
  primaryButton: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    shadowColor: COLORS.accent,
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2
  },
  compactButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    minHeight: 40
  },
  disabledButton: {
    opacity: 0.7
  },
  primaryButtonText: {
    color: COLORS.card,
    fontSize: 15,
    fontWeight: '800'
  },
  secondaryButton: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center'
  },
  secondaryButtonText: {
    color: COLORS.text,
    fontWeight: '800'
  },
  dangerButton: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#efc1c3',
    backgroundColor: COLORS.dangerSoft,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center'
  },
  dangerButtonText: {
    color: COLORS.danger,
    fontWeight: '800'
  },
  listContent: {
    paddingBottom: 18,
    gap: 14
  },
  emptyContent: {
    flexGrow: 1,
    justifyContent: 'center'
  },
  recipeCard: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border
  },
  recipeImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#ddd'
  },
  recipeImageFallback: {
    width: '100%',
    height: 180,
    backgroundColor: '#ddd'
  },
  recipeTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.text,
    paddingHorizontal: 16,
    paddingTop: 14
  },
  recipeDescription: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 16,
    paddingTop: 6
  },
  recipeMetaRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexWrap: 'wrap'
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#fbefe7'
  },
  metaChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text
  },
  groupCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    gap: 8
  },
  groupName: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.text
  },
  groupDescription: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 20
  },
  groupCount: {
    color: COLORS.accent,
    fontWeight: '700'
  },
  profileHero: {
    backgroundColor: COLORS.card,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    alignItems: 'center',
    gap: 10
  },
  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: COLORS.accentSoft,
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarText: {
    color: COLORS.accent,
    fontSize: 30,
    fontWeight: '900'
  },
  profileName: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.text,
    textAlign: 'center'
  },
  profileEmail: {
    color: COLORS.muted,
    fontSize: 14
  },
  profileBio: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center'
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    alignItems: 'center'
  },
  statValue: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.text
  },
  statLabel: {
    color: COLORS.muted,
    marginTop: 4,
    fontWeight: '700'
  },
  detailContainer: {
    paddingHorizontal: 18,
    paddingTop: 32,
    paddingBottom: 140,
    gap: 14
  },
  detailImage: {
    width: '100%',
    height: 210,
    borderRadius: 22,
    backgroundColor: '#ddd'
  },
  detailImageFallback: {
    width: '100%',
    height: 210,
    borderRadius: 22,
    backgroundColor: '#ddd'
  },
  detailTitle: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '900',
    color: COLORS.text
  },
  detailDescription: {
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 22
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  chip: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: COLORS.accentSoft
  },
  chipText: {
    fontWeight: '700',
    color: COLORS.accent
  },
  helperText: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 20
  },
  stack: {
    gap: 12
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border
  },
  itemText: {
    color: COLORS.text,
    fontWeight: '700',
    flex: 1
  },
  itemAmount: {
    color: COLORS.muted,
    fontWeight: '700'
  },
  stepBlock: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start'
  },
  stepTextBlock: {
    flex: 1,
    gap: 4
  },
  expandHint: {
    color: COLORS.accent,
    fontSize: 12,
    marginTop: 4,
    fontWeight: '700'
  },
  stepIndex: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.accent,
    color: COLORS.card,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontWeight: '900'
  },
  stepText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22
  },
  formContainer: {
    paddingHorizontal: 18,
    paddingTop: 32,
    paddingBottom: 120,
    gap: 14
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 4
  },
  choiceRow: {
    flexDirection: 'row',
    gap: 10
  },
  imageActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 10
  },
  choiceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  choiceButton: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    minWidth: 100,
    alignItems: 'center'
  },
  choiceButtonWrap: {
    minWidth: '48%'
  },
  choiceButtonActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent
  },
  choiceButtonText: {
    color: COLORS.text,
    fontWeight: '800',
    textAlign: 'center'
  },
  choiceButtonTextActive: {
    color: COLORS.card
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.text
  },
  sectionAction: {
    color: COLORS.accent,
    fontWeight: '800'
  },
  entryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10
  },
  previewImage: {
    width: '100%',
    height: 180,
    borderRadius: 20,
    marginTop: 10,
    backgroundColor: '#ddd'
  },
  entryRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start'
  },
  flexGrow: {
    flex: 1
  },
  amountField: {
    width: 120
  },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10
  },
  unitLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text
  },
  unitSelect: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: COLORS.cardSoft
  },
  unitSelectText: {
    color: COLORS.text
  },
  unitOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10
  },
  unitOption: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: COLORS.card
  },
  unitOptionActive: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accentSoft
  },
  unitOptionText: {
    color: COLORS.text,
    fontWeight: '700'
  },
  unitOptionTextActive: {
    color: COLORS.accent
  },
  inlineAction: {
    alignSelf: 'flex-start'
  },
  inlineActionText: {
    color: COLORS.danger,
    fontWeight: '800'
  },
  stepLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.text
  },
  backHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 4
  },
  backTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.text
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: 54,
    justifyContent: 'flex-end'
  },
  iconButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center'
  },
  iconPlaceholder: {
    width: 34,
    height: 34
  },
  groupRecipeRow: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 14,
    gap: 10,
    flexDirection: 'row',
    alignItems: 'center'
  },
  smallAction: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: COLORS.dangerSoft
  },
  smallActionText: {
    color: COLORS.danger,
    fontWeight: '800'
  },
  tabsBar: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 28,
    backgroundColor: COLORS.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    gap: 4
  },
  tabLabel: {
    fontSize: 11,
    color: COLORS.muted,
    fontWeight: '700'
  },
  tabLabelActive: {
    color: COLORS.accent
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 36,
    paddingHorizontal: 20,
    gap: 10,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  emptyStateText: {
    textAlign: 'center',
    color: COLORS.muted,
    lineHeight: 20,
    fontWeight: '700'
  }
});
