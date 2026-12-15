import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EvidenceBadge } from '@/components/agewise/EvidenceBadge';
import { ExternalLink } from '@/components/external-link';
import { MinimalPalette } from '@/constants/minimal-theme';
import { BottomTabInset, Fonts, MaxContentWidth, Spacing } from '@/constants/theme';
import { DEVELOPER_PROFILE } from '@/data/developer';
import {
  EVIDENCE_LABELS,
  GENERATION_BOUNDARIES,
  GENERATIONS_BY_ID,
  METHODOLOGY_SOURCES,
} from '@/data/generations';
import type { EvidenceType } from '@/types/agewise';
import { formatYearRange } from '@/utils/age-engine';

type AboutTab = 'developer' | 'methodology';

const PRIMARY_COHORTS = GENERATION_BOUNDARIES.filter((b) => b.isPrimaryTableEntry);
const EVIDENCE_ORDER: EvidenceType[] = [
  'demographic-research',
  'cohort-observation',
  'editorial-guidance',
  'personalized-answers',
];

export default function AboutScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<AboutTab>('developer');

  const bottomPadding = safeAreaInsets.bottom + BottomTabInset + Spacing.four;
  const topPadding = Platform.OS === 'web' ? Spacing.six : safeAreaInsets.top + Spacing.two;

  return (
    <ScrollView
      style={styles.scrollView}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.scrollContent,
        {
          paddingTop: topPadding,
          paddingBottom: bottomPadding,
          paddingLeft: Math.max(Spacing.three, safeAreaInsets.left + Spacing.three),
          paddingRight: Math.max(Spacing.three, safeAreaInsets.right + Spacing.three),
        },
      ]}>
      <View style={styles.innerContainer}>
        {/* Page Header */}
        <View style={styles.pageHeader}>
          <Text style={styles.pageKicker}>ABOUT</Text>
          <Text style={styles.pageTitle}>Developer & App Details</Text>
        </View>

        {/* Minimal White + Blue Segmented Switch */}
        <View style={styles.segmentBar}>
          <Pressable
            onPress={() => setActiveTab('developer')}
            accessibilityRole="tab"
            accessibilityState={{ selected: activeTab === 'developer' }}
            style={[
              styles.segmentBtn,
              activeTab === 'developer' && styles.segmentBtnActive,
            ]}>
            <SymbolView
              name={{ ios: 'person.fill', android: 'person', web: 'person' }}
              size={14}
              tintColor={
                activeTab === 'developer'
                  ? MinimalPalette.blueDeep
                  : MinimalPalette.inkMuted
              }
            />
            <Text
              style={[
                styles.segmentText,
                activeTab === 'developer' && styles.segmentTextActive,
              ]}>
              Developer
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('methodology')}
            accessibilityRole="tab"
            accessibilityState={{ selected: activeTab === 'methodology' }}
            style={[
              styles.segmentBtn,
              activeTab === 'methodology' && styles.segmentBtnActive,
            ]}>
            <SymbolView
              name={{ ios: 'book.closed.fill', android: 'menu_book', web: 'menu_book' }}
              size={14}
              tintColor={
                activeTab === 'methodology'
                  ? MinimalPalette.blueDeep
                  : MinimalPalette.inkMuted
              }
            />
            <Text
              style={[
                styles.segmentText,
                activeTab === 'methodology' && styles.segmentTextActive,
              ]}>
              App & Methodology
            </Text>
          </Pressable>
        </View>

        {activeTab === 'developer' ? (
          <Animated.View entering={FadeIn.duration(220)} style={styles.sectionStack}>
            {/* Developer Identity Hero */}
            <Animated.View entering={FadeInDown.duration(320)} style={styles.profileCard}>
              <View style={styles.topAccentLine} />
              <View style={styles.profileInner}>
                <View style={styles.profileHeaderRow}>
                  <View style={styles.avatarCircle}>
                    <Text style={styles.avatarInitials}>{DEVELOPER_PROFILE.initials}</Text>
                  </View>
                  <View style={styles.profileHeaderText}>
                    <Text style={styles.devKicker}>CREATOR & DEVELOPER</Text>
                    <Text style={styles.devName}>{DEVELOPER_PROFILE.fullName}</Text>
                  </View>
                </View>

                <View style={styles.rolesWrap}>
                  {DEVELOPER_PROFILE.roles.map((role) => (
                    <View key={role} style={styles.rolePill}>
                      <Text style={styles.rolePillText}>{role}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.mottoBox}>
                  <Text style={styles.mottoText}>“{DEVELOPER_PROFILE.motto}”</Text>
                </View>

                <View style={styles.quickMetaRow}>
                  <View style={styles.quickMetaItem}>
                    <SymbolView
                      name={{ ios: 'globe', android: 'public', web: 'public' }}
                      size={13}
                      tintColor={MinimalPalette.bluePrimary}
                    />
                    <Text style={styles.quickMetaText}>{DEVELOPER_PROFILE.location}</Text>
                  </View>
                  <Text style={styles.metaDot}>·</Text>
                  <View style={styles.quickMetaItem}>
                    <SymbolView
                      name={{ ios: 'briefcase.fill', android: 'work', web: 'work' }}
                      size={13}
                      tintColor={MinimalPalette.bluePrimary}
                    />
                    <Text style={styles.quickMetaText}>
                      {DEVELOPER_PROFILE.experienceSummary}
                    </Text>
                  </View>
                </View>
              </View>
            </Animated.View>

            {/* 1. Personal Introduction */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardKicker}>PERSONAL INTRODUCTION</Text>
                <Text style={styles.cardTitle}>About Me</Text>
              </View>
              {DEVELOPER_PROFILE.introductionParagraphs.map((para) => (
                <Text key={para} style={styles.bodyText}>
                  {para}
                </Text>
              ))}
              <View style={styles.approachBox}>
                <Text style={styles.approachLabel}>CORE APPROACH</Text>
                <Text style={styles.approachText}>{DEVELOPER_PROFILE.approachQuote}</Text>
              </View>
            </View>

            {/* 2. Education & Academic Interests */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardKicker}>EDUCATION & RESEARCH</Text>
                <Text style={styles.cardTitle}>Academic Background</Text>
              </View>

              <View style={styles.listStack}>
                {DEVELOPER_PROFILE.education.map((edu, idx) => (
                  <View
                    key={edu.degree}
                    style={[styles.eduRow, idx > 0 && styles.rowDivider]}>
                    <View style={styles.eduIconWrap}>
                      <SymbolView
                        name={{ ios: 'graduationcap.fill', android: 'school', web: 'school' }}
                        size={16}
                        tintColor={MinimalPalette.bluePrimary}
                      />
                    </View>
                    <View style={styles.eduContent}>
                      <View style={styles.eduTopLine}>
                        <Text style={styles.eduDegree}>{edu.degree}</Text>
                        <View
                          style={[
                            styles.statusBadge,
                            edu.status === 'Currently Pursuing' &&
                              styles.statusBadgeActive,
                          ]}>
                          <Text
                            style={[
                              styles.statusBadgeText,
                              edu.status === 'Currently Pursuing' &&
                                styles.statusBadgeTextActive,
                            ]}>
                            {edu.status}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.eduInstitution}>{edu.institution}</Text>
                    </View>
                  </View>
                ))}
              </View>

              <View style={styles.subSection}>
                <Text style={styles.subHeading}>Academic & Research Interests</Text>
                <View style={styles.chipsWrap}>
                  {DEVELOPER_PROFILE.academicInterests.map((interest) => (
                    <View key={interest} style={styles.interestChip}>
                      <Text style={styles.interestChipText}>{interest}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.ambitionBox}>
                <SymbolView
                  name={{ ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }}
                  size={14}
                  tintColor={MinimalPalette.bluePrimary}
                />
                <Text style={styles.ambitionText}>
                  {DEVELOPER_PROFILE.academicAmbition}
                </Text>
              </View>
            </View>

            {/* 3. Professional Experience */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardKicker}>CAREER & TEACHING</Text>
                <Text style={styles.cardTitle}>Professional Experience</Text>
              </View>

              <View style={styles.expStack}>
                {DEVELOPER_PROFILE.experience.map((exp, expIdx) => (
                  <View
                    key={exp.organization}
                    style={[styles.expOrgBlock, expIdx > 0 && styles.rowDivider]}>
                    <View style={styles.expOrgHeader}>
                      <View style={styles.expOrgDot} />
                      <Text style={styles.expOrgName}>{exp.organization}</Text>
                    </View>

                    <View style={styles.rolesStack}>
                      {exp.roles.map((role) => (
                        <View key={role.title} style={styles.roleBlock}>
                          <Text style={styles.roleTitle}>{role.title}</Text>
                          {role.highlights.map((bullet) => (
                            <View key={bullet} style={styles.bulletRow}>
                              <View style={styles.bulletDot} />
                              <Text style={styles.bulletText}>{bullet}</Text>
                            </View>
                          ))}
                        </View>
                      ))}
                    </View>
                  </View>
                ))}
              </View>
            </View>

            {/* 4. Technical Profile */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardKicker}>TECHNICAL PROFILE</Text>
                <Text style={styles.cardTitle}>Focus Domains</Text>
              </View>

              <View style={styles.domainsStack}>
                {DEVELOPER_PROFILE.technicalDomains.map((domain) => (
                  <View key={domain.category} style={styles.domainBlock}>
                    <Text style={styles.subHeading}>{domain.category}</Text>
                    <View style={styles.chipsWrap}>
                      {domain.items.map((item) => (
                        <View key={item} style={styles.techChip}>
                          <Text style={styles.techChipText}>{item}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </Animated.View>
        ) : (
          <Animated.View entering={FadeIn.duration(220)} style={styles.sectionStack}>
            {/* About AGEWISE */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardKicker}>AGEWISE · VERSION 1.0.0</Text>
                <Text style={styles.cardTitle}>How AGEWISE Uses Research</Text>
              </View>
              <Text style={styles.bodyText}>
                Generations are helpful lenses for understanding shared historical eras,
                economic shifts, and technology milestones—never personality tests or
                destiny. Your birth date tells a story about the backdrop you grew up in,
                while your choices and values define your path.
              </Text>
              <View style={styles.ambitionBox}>
                <SymbolView
                  name={{ ios: 'lock.shield.fill', android: 'shield', web: 'shield' }}
                  size={15}
                  tintColor={MinimalPalette.bluePrimary}
                />
                <Text style={styles.ambitionText}>
                  100% Local Processing: your date of birth and questionnaire responses stay
                  on your device with no account or backend required.
                </Text>
              </View>
            </View>

            {/* Generation Classification Table */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardKicker}>CLASSIFICATION BOUNDARIES</Text>
                <Text style={styles.cardTitle}>Working Birth-Year Table</Text>
              </View>
              <Text style={styles.bodyText}>
                Cohort cutoffs vary slightly across demographic institutions. AGEWISE uses
                widely cited working boundaries and notes boundary overlap near cusps:
              </Text>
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

            {/* Evidence Tag Legend */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardKicker}>TRANSPARENCY</Text>
                <Text style={styles.cardTitle}>Evidence & Guidance Labels</Text>
              </View>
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

            {/* Research Sources */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardKicker}>REFERENCES</Text>
                <Text style={styles.cardTitle}>Research Sources</Text>
              </View>
              <View style={styles.sourcesList}>
                {METHODOLOGY_SOURCES.map((source, idx) => (
                  <View
                    key={source.id}
                    style={[styles.sourceItem, idx > 0 && styles.rowDivider]}>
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
          </Animated.View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: MinimalPalette.canvasSubtle,
  },
  scrollContent: {
    alignItems: 'center',
  },
  innerContainer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: 16,
  },
  pageHeader: {
    gap: 3,
    paddingHorizontal: 2,
  },
  pageKicker: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  pageTitle: {
    color: MinimalPalette.ink,
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  segmentBar: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 15,
    backgroundColor: MinimalPalette.surface,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 10,
    borderRadius: 11,
  },
  segmentBtnActive: {
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  segmentText: {
    color: MinimalPalette.inkMuted,
    fontSize: 13.5,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: MinimalPalette.blueDeep,
    fontWeight: '700',
  },
  sectionStack: {
    gap: 16,
  },
  profileCard: {
    backgroundColor: MinimalPalette.surface,
    backgroundImage: 'linear-gradient(180deg, #EFF6FF 0%, #FFFFFF 55%)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    overflow: 'hidden',
  },
  topAccentLine: {
    height: 4,
    width: '100%',
    backgroundColor: MinimalPalette.bluePrimary,
    backgroundImage: 'linear-gradient(90deg, #2563EB 0%, #60A5FA 100%)',
  },
  profileInner: {
    padding: Spacing.four,
    gap: 16,
  },
  profileHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: MinimalPalette.bluePrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  profileHeaderText: {
    flex: 1,
    gap: 3,
  },
  devKicker: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  devName: {
    color: MinimalPalette.ink,
    fontSize: 22,
    lineHeight: 27,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  rolesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  rolePill: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  rolePillText: {
    color: MinimalPalette.blueDeep,
    fontSize: 12.5,
    fontWeight: '700',
  },
  mottoBox: {
    borderLeftWidth: 3,
    borderLeftColor: MinimalPalette.bluePrimary,
    backgroundColor: MinimalPalette.surfaceMuted,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 12,
  },
  mottoText: {
    color: MinimalPalette.ink,
    fontSize: 14.5,
    lineHeight: 21,
    fontWeight: '600',
  },
  quickMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  quickMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  quickMetaText: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  metaDot: {
    color: MinimalPalette.border,
    fontSize: 14,
  },
  card: {
    backgroundColor: MinimalPalette.surface,
    borderRadius: 22,
    padding: Spacing.four,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 14,
  },
  cardHeader: {
    gap: 3,
  },
  cardKicker: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  cardTitle: {
    color: MinimalPalette.ink,
    fontSize: 19,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  bodyText: {
    color: MinimalPalette.inkSecondary,
    fontSize: 14.5,
    lineHeight: 22,
  },
  approachBox: {
    backgroundColor: MinimalPalette.blueSoft,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    padding: 14,
    gap: 4,
  },
  approachLabel: {
    color: MinimalPalette.bluePrimary,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  approachText: {
    color: MinimalPalette.blueDark,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
  listStack: {
    gap: 0,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: MinimalPalette.divider,
    paddingTop: 14,
    marginTop: 14,
  },
  eduRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  eduIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eduContent: {
    flex: 1,
    gap: 4,
  },
  eduTopLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 6,
  },
  eduDegree: {
    color: MinimalPalette.ink,
    fontSize: 15.5,
    fontWeight: '700',
  },
  eduInstitution: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13.5,
    lineHeight: 19,
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
  },
  statusBadgeActive: {
    backgroundColor: MinimalPalette.blueSoft,
    borderColor: MinimalPalette.blueLight,
  },
  statusBadgeText: {
    color: MinimalPalette.inkSecondary,
    fontSize: 11,
    fontWeight: '700',
  },
  statusBadgeTextActive: {
    color: MinimalPalette.blueDeep,
  },
  subSection: {
    gap: 10,
    paddingTop: 6,
  },
  subHeading: {
    color: MinimalPalette.ink,
    fontSize: 14.5,
    fontWeight: '700',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
  },
  interestChipText: {
    color: MinimalPalette.ink,
    fontSize: 12.5,
    fontWeight: '600',
  },
  ambitionBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 13,
    borderRadius: 14,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  ambitionText: {
    flex: 1,
    color: MinimalPalette.blueDark,
    fontSize: 13.5,
    lineHeight: 19.5,
    fontWeight: '500',
  },
  expStack: {
    gap: 0,
  },
  expOrgBlock: {
    gap: 12,
  },
  expOrgHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  expOrgDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: MinimalPalette.bluePrimary,
  },
  expOrgName: {
    color: MinimalPalette.ink,
    fontSize: 16.5,
    fontWeight: '800',
  },
  rolesStack: {
    gap: 14,
    paddingLeft: 19,
  },
  roleBlock: {
    gap: 7,
  },
  roleTitle: {
    color: MinimalPalette.blueDeep,
    fontSize: 14.5,
    fontWeight: '700',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  bulletDot: {
    width: 5,
    height: 5,
    borderRadius: 999,
    backgroundColor: MinimalPalette.blueBorder,
    marginTop: 8,
  },
  bulletText: {
    flex: 1,
    color: MinimalPalette.inkSecondary,
    fontSize: 13.5,
    lineHeight: 20,
  },
  domainsStack: {
    gap: 16,
  },
  domainBlock: {
    gap: 9,
  },
  techChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  techChipText: {
    color: MinimalPalette.blueDeep,
    fontSize: 12.5,
    fontWeight: '600',
  },
  table: {
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    borderRadius: 15,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 10,
  },
  tableRowDivider: {
    borderTopWidth: 1,
    borderTopColor: MinimalPalette.divider,
  },
  tableNameCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    flex: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
  },
  tableName: {
    color: MinimalPalette.ink,
    fontSize: 13.5,
    fontWeight: '600',
  },
  tableYears: {
    color: MinimalPalette.inkSecondary,
    fontFamily: Fonts.mono,
    fontSize: 12,
  },
  legendList: {
    gap: 10,
  },
  legendItem: {
    padding: 13,
    borderRadius: 14,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 7,
  },
  legendDesc: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13,
    lineHeight: 18.5,
  },
  sourcesList: {
    gap: 0,
  },
  sourceItem: {
    gap: 5,
  },
  sourceOrg: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  sourceTitle: {
    color: MinimalPalette.ink,
    fontSize: 14.5,
    fontWeight: '700',
    lineHeight: 20,
  },
  sourceDesc: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13,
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
