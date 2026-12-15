import { SymbolView } from 'expo-symbols';
import { StyleSheet, Text, View } from 'react-native';

import { MinimalPalette } from '@/constants/minimal-theme';
import { EVIDENCE_LABELS } from '@/data/generations';
import type { CrossPlatformSymbol, EvidenceType } from '@/types/agewise';

const EVIDENCE_ICONS: Record<EvidenceType, CrossPlatformSymbol> = {
  'demographic-research': { ios: 'checkmark.seal.fill', android: 'verified', web: 'verified' },
  'cohort-observation': { ios: 'eye.fill', android: 'insights', web: 'insights' },
  'editorial-guidance': { ios: 'lightbulb.fill', android: 'lightbulb', web: 'lightbulb' },
  'personalized-answers': { ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' },
};

interface EvidenceBadgeProps {
  type: EvidenceType;
  accentColor?: string;
  blueTint?: boolean;
}

export function EvidenceBadge({
  type,
  accentColor,
  blueTint = false,
}: EvidenceBadgeProps) {
  const meta = EVIDENCE_LABELS[type];
  const icon = EVIDENCE_ICONS[type];

  const bg = blueTint ? MinimalPalette.blueSoft : MinimalPalette.surfaceMuted;
  const textColor =
    accentColor ?? (blueTint ? MinimalPalette.blueDeep : MinimalPalette.inkSecondary);
  const borderColor = blueTint ? MinimalPalette.blueLight : MinimalPalette.border;

  return (
    <View
      style={[styles.badge, { backgroundColor: bg, borderColor }]}
      accessibilityLabel={`Source basis: ${meta.label}`}>
      <SymbolView name={icon} size={12} tintColor={textColor} />
      <Text style={[styles.label, { color: textColor }]}>{meta.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
