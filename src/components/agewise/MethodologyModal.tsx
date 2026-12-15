import { SymbolView } from 'expo-symbols';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EvidenceBadge } from '@/components/agewise/EvidenceBadge';
import { ExternalLink } from '@/components/external-link';
import { MinimalPalette } from '@/constants/minimal-theme';
import { Fonts, MaxContentWidth, Spacing } from '@/constants/theme';
import {
  EVIDENCE_LABELS,
  GENERATION_BOUNDARIES,
  GENERATIONS_BY_ID,
  METHODOLOGY_SOURCES,
} from '@/data/generations';
import type { EvidenceType } from '@/types/agewise';
import { formatYearRange } from '@/utils/age-engine';

interface MethodologyModalProps {
  visible: boolean;
  onClose: () => void;
}

const EVIDENCE_ORDER: EvidenceType[] = [
  'demographic-research',
  'cohort-observation',
  'editorial-guidance',
  'personalized-answers',
];

const PRIMARY_COHORTS = GENERATION_BOUNDARIES.filter((b) => b.isPrimaryTableEntry);

export function MethodologyModal({ visible, onClose }: MethodologyModalProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <View
        style={[
          styles.root,
          {
            paddingTop: insets.top + 8,
            paddingBottom: insets.bottom,
          },
        ]}>
        <View style={styles.header}>
          <View>
            <Text style={styles.kicker}>AGEWISE</Text>
            <Text style={styles.title}>Research Methodology</Text>
          </View>
          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Close methodology modal"
            style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}>
            <SymbolView
              name={{ ios: 'xmark', android: 'close', web: 'close' }}
              size={16}
              tintColor={MinimalPalette.ink}
            />
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.innerContainer}>
            <View style={styles.section}>
              <Text style={styles.sectionHeading}>
                How AGEWISE Uses Generational Research
              </Text>
              <Text style={styles.body}>
                Generations are helpful lenses for understanding shared historical events,
                economic shifts, and technology eras—not personality tests or destiny.
              </Text>
            </View>

            <View style={styles.plainSection}>
              <Text style={styles.sectionHeading}>Working Birth-Year Classification</Text>
              <View style={styles.table}>
                {PRIMARY_COHORTS.map((cohort, idx) => {
                  const dotColor = GENERATIONS_BY_ID[cohort.id].visual.light.accent;
                  return (
                    <View
                      key={cohort.id}
                      style={[styles.tableRow, idx > 0 && styles.tableRowDivider]}>
                      <View style={styles.tableNameCell}>
                        <View style={[styles.dot, { backgroundColor: dotColor }]} />
                        <Text style={styles.tableName}>{cohort.name}</Text>
                      </View>
                      <Text style={styles.tableYears}>{formatYearRange(cohort)}</Text>
                    </View>
                  );
                })}
              </View>
            </View>

            <View style={styles.plainSection}>
              <Text style={styles.sectionHeading}>Distinguishing Evidence & Guidance</Text>
              <View style={styles.legendList}>
                {EVIDENCE_ORDER.map((type) => (
                  <View key={type} style={styles.legendItem}>
                    <EvidenceBadge
                      type={type}
                      blueTint={
                        type === 'demographic-research' || type === 'personalized-answers'
                      }
                    />
                    <Text style={styles.legendDesc}>
                      {EVIDENCE_LABELS[type].shortDescription}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.plainSection}>
              <Text style={styles.sectionHeading}>Research References</Text>
              <View style={styles.sourcesList}>
                {METHODOLOGY_SOURCES.map((source) => (
                  <View key={source.id} style={styles.sourceCard}>
                    <Text style={styles.sourceOrg}>{source.organization}</Text>
                    <Text style={styles.sourceTitle}>{source.title}</Text>
                    <Text style={styles.sourceDesc}>{source.description}</Text>
                    <ExternalLink href={source.url} asChild>
                      <Pressable
                        style={({ pressed }) => [
                          styles.sourceLinkRow,
                          pressed && styles.pressed,
                        ]}>
                        <Text style={styles.sourceLinkText}>Read reference</Text>
                        <SymbolView
                          name={{
                            ios: 'arrow.up.right.square',
                            android: 'open_in_new',
                            web: 'open_in_new',
                          }}
                          size={13}
                          tintColor={MinimalPalette.bluePrimary}
                        />
                      </Pressable>
                    </ExternalLink>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: MinimalPalette.canvas,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: MinimalPalette.border,
  },
  kicker: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  title: {
    color: MinimalPalette.ink,
    fontSize: 20,
    fontWeight: '700',
    marginTop: 2,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: MinimalPalette.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.five,
    alignItems: 'center',
  },
  innerContainer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: 22,
  },
  section: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    gap: 8,
  },
  plainSection: {
    gap: 10,
  },
  sectionHeading: {
    color: MinimalPalette.ink,
    fontSize: 17,
    fontWeight: '700',
  },
  body: {
    color: MinimalPalette.inkSecondary,
    fontSize: 14.5,
    lineHeight: 21,
  },
  table: {
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  tableRowDivider: {
    borderTopWidth: 1,
    borderTopColor: MinimalPalette.divider,
  },
  tableNameCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 999,
  },
  tableName: {
    color: MinimalPalette.ink,
    fontSize: 14,
    fontWeight: '600',
  },
  tableYears: {
    color: MinimalPalette.inkSecondary,
    fontFamily: Fonts.mono,
    fontSize: 12.5,
  },
  legendList: {
    gap: 10,
  },
  legendItem: {
    padding: 14,
    borderRadius: 14,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 8,
  },
  legendDesc: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13.5,
    lineHeight: 19,
  },
  sourcesList: {
    gap: 12,
  },
  sourceCard: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 6,
  },
  sourceOrg: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  sourceTitle: {
    color: MinimalPalette.ink,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
  },
  sourceDesc: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13.5,
    lineHeight: 19,
  },
  sourceLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  sourceLinkText: {
    color: MinimalPalette.bluePrimary,
    fontSize: 13.5,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.72,
  },
});
