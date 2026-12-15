import { SymbolView } from 'expo-symbols';
import { type ComponentRef, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { MinimalPalette } from '@/constants/minimal-theme';
import { Spacing } from '@/constants/theme';
import type { DateOfBirthInput } from '@/types/agewise';
import {
  MONTH_NAMES,
  MONTH_SHORT_NAMES,
  validateDateOfBirth,
} from '@/utils/age-engine';

interface DOBPickerProps {
  initialDob?: DateOfBirthInput | null;
  onSubmit: (dob: DateOfBirthInput) => void;
}

interface ExamplePreset {
  label: string;
  dob: DateOfBirthInput;
}

const EXAMPLE_DATES: ExamplePreset[] = [
  { label: 'Gen Z · 2002', dob: { year: 2002, month: 6, day: 15 } },
  { label: 'Millennial · 1990', dob: { year: 1990, month: 9, day: 22 } },
  { label: 'Gen X · 1974', dob: { year: 1974, month: 4, day: 8 } },
  { label: 'Boomer · 1956', dob: { year: 1956, month: 11, day: 3 } },
  { label: 'Gen Alpha · 2018', dob: { year: 2018, month: 3, day: 12 } },
  { label: 'Silent · 1939', dob: { year: 1939, month: 8, day: 19 } },
];

export function DOBPicker({ initialDob, onSubmit }: DOBPickerProps) {
  const [month, setMonth] = useState<number | null>(initialDob?.month ?? null);
  const [dayText, setDayText] = useState<string>(
    initialDob ? String(initialDob.day) : ''
  );
  const [yearText, setYearText] = useState<string>(
    initialDob ? String(initialDob.year) : ''
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [monthModalOpen, setMonthModalOpen] = useState(false);

  const dayInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const yearInputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const handleSelectMonth = (selectedMonth: number) => {
    setMonth(selectedMonth);
    setErrorMessage(null);
    setMonthModalOpen(false);
    setTimeout(() => dayInputRef.current?.focus(), 100);
  };

  const handleDayChange = (raw: string) => {
    const digitsOnly = raw.replace(/[^0-9]/g, '').slice(0, 2);
    setDayText(digitsOnly);
    setErrorMessage(null);
    if (digitsOnly.length === 2) {
      yearInputRef.current?.focus();
    }
  };

  const handleYearChange = (raw: string) => {
    const digitsOnly = raw.replace(/[^0-9]/g, '').slice(0, 4);
    setYearText(digitsOnly);
    setErrorMessage(null);
  };

  const handleCalculate = () => {
    const validation = validateDateOfBirth(yearText, month ?? '', dayText);
    if (!validation.isValid || !validation.dob) {
      setErrorMessage(validation.error ?? 'Please enter a valid date of birth.');
      return;
    }
    setErrorMessage(null);
    onSubmit(validation.dob);
  };

  const handlePresetTap = (preset: ExamplePreset) => {
    setMonth(preset.dob.month);
    setDayText(String(preset.dob.day));
    setYearText(String(preset.dob.year));
    setErrorMessage(null);
    onSubmit(preset.dob);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionKicker}>DATE OF BIRTH</Text>
        <Text style={styles.sectionTitle}>Enter Your Birth Date</Text>
        <Text style={styles.sectionSubtitle}>
          Calculated against today’s exact calendar date.
        </Text>
      </View>

      {/* Structured 3-field DOB Selector */}
      <View style={styles.fieldsRow}>
        {/* Month Selector */}
        <View style={styles.monthColumn}>
          <Text style={styles.fieldLabel}>Month</Text>
          <Pressable
            onPress={() => setMonthModalOpen(true)}
            accessibilityRole="button"
            accessibilityLabel={
              month ? `Selected birth month ${MONTH_NAMES[month - 1]}` : 'Select birth month'
            }
            style={({ pressed }) => [
              styles.inputBox,
              styles.monthButton,
              Boolean(month) && styles.inputBoxFilled,
              Boolean(errorMessage && !month) && styles.inputBoxError,
              pressed && styles.pressed,
            ]}>
            <Text
              numberOfLines={1}
              style={[
                styles.monthValue,
                !month && styles.placeholderText,
              ]}>
              {month ? MONTH_SHORT_NAMES[month - 1] : 'Select'}
            </Text>
            <SymbolView
              name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
              size={15}
              tintColor={MinimalPalette.bluePrimary}
            />
          </Pressable>
        </View>

        {/* Day Input */}
        <View style={styles.dayColumn}>
          <Text style={styles.fieldLabel}>Day</Text>
          <TextInput
            ref={dayInputRef}
            value={dayText}
            onChangeText={handleDayChange}
            placeholder="DD"
            placeholderTextColor={MinimalPalette.inkMuted}
            keyboardType="number-pad"
            maxLength={2}
            returnKeyType="next"
            onSubmitEditing={() => yearInputRef.current?.focus()}
            accessibilityLabel="Birth day"
            style={[
              styles.inputBox,
              styles.textInput,
              dayText.length > 0 && styles.inputBoxFilled,
              Boolean(errorMessage && !dayText) && styles.inputBoxError,
            ]}
          />
        </View>

        {/* Year Input */}
        <View style={styles.yearColumn}>
          <Text style={styles.fieldLabel}>Year</Text>
          <TextInput
            ref={yearInputRef}
            value={yearText}
            onChangeText={handleYearChange}
            placeholder="YYYY"
            placeholderTextColor={MinimalPalette.inkMuted}
            keyboardType="number-pad"
            maxLength={4}
            returnKeyType="done"
            onSubmitEditing={handleCalculate}
            accessibilityLabel="Birth year"
            style={[
              styles.inputBox,
              styles.textInput,
              yearText.length > 0 && styles.inputBoxFilled,
              Boolean(errorMessage && !yearText) && styles.inputBoxError,
            ]}
          />
        </View>
      </View>

      {/* Inline Validation Message */}
      {errorMessage ? (
        <View accessibilityRole="alert" style={styles.errorBanner}>
          <SymbolView
            name={{ ios: 'exclamationmark.triangle.fill', android: 'warning', web: 'warning' }}
            size={15}
            tintColor={MinimalPalette.dangerText}
          />
          <Text style={styles.errorText}>{errorMessage}</Text>
        </View>
      ) : null}

      {/* Primary Action Button */}
      <Pressable
        onPress={handleCalculate}
        accessibilityRole="button"
        accessibilityLabel="Calculate My Generation"
        style={({ pressed }) => [
          styles.ctaButton,
          pressed && styles.ctaPressed,
        ]}>
        <Text style={styles.ctaText}>Calculate My Generation</Text>
        <SymbolView
          name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
          size={16}
          weight="semibold"
          tintColor="#FFFFFF"
        />
      </Pressable>

      {/* Local Privacy Assurance */}
      <View style={styles.privacyRow}>
        <SymbolView
          name={{ ios: 'lock.fill', android: 'lock', web: 'lock' }}
          size={12}
          tintColor={MinimalPalette.bluePrimary}
        />
        <Text style={styles.privacyText}>
          Processed locally on your device · No sign-up required
        </Text>
      </View>

      {/* Example Quick-Explore Strip */}
      <View style={styles.examplesSection}>
        <Text style={styles.examplesLabel}>Or try an example date</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.examplesRow}>
          {EXAMPLE_DATES.map((preset) => (
            <Pressable
              key={preset.label}
              onPress={() => handlePresetTap(preset)}
              accessibilityRole="button"
              accessibilityLabel={`Try example date ${preset.label}`}
              style={({ pressed }) => [styles.exampleChip, pressed && styles.pressed]}>
              <Text style={styles.exampleChipText}>{preset.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Accessible Month Picker Modal */}
      <Modal
        visible={monthModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setMonthModalOpen(false)}>
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setMonthModalOpen(false)}>
          <Pressable
            onPress={(e) => e.stopPropagation()}
            style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Birth Month</Text>
              <Pressable
                onPress={() => setMonthModalOpen(false)}
                accessibilityRole="button"
                accessibilityLabel="Close month selector"
                style={({ pressed }) => [styles.closeBtn, pressed && styles.pressed]}>
                <SymbolView
                  name={{ ios: 'xmark', android: 'close', web: 'close' }}
                  size={15}
                  tintColor={MinimalPalette.ink}
                />
              </Pressable>
            </View>

            <View style={styles.monthGrid}>
              {MONTH_NAMES.map((name, idx) => {
                const monthNumber = idx + 1;
                const isSelected = month === monthNumber;
                return (
                  <Pressable
                    key={name}
                    onPress={() => handleSelectMonth(monthNumber)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    style={({ pressed }) => [
                      styles.monthOption,
                      isSelected && styles.monthOptionSelected,
                      pressed && styles.pressed,
                    ]}>
                    <Text
                      style={[
                        styles.monthOptionNum,
                        isSelected && styles.monthOptionNumSelected,
                      ]}>
                      {String(monthNumber).padStart(2, '0')}
                    </Text>
                    <Text
                      style={[
                        styles.monthOptionLabel,
                        isSelected && styles.monthOptionLabelSelected,
                      ]}>
                      {name.slice(0, 3)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: MinimalPalette.surface,
    borderRadius: 22,
    padding: Spacing.four,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 18,
  },
  headerRow: {
    gap: 4,
  },
  sectionKicker: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  sectionTitle: {
    color: MinimalPalette.ink,
    fontSize: 19,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  sectionSubtitle: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13.5,
    lineHeight: 19,
  },
  fieldsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  monthColumn: {
    flex: 1.35,
    gap: 6,
  },
  dayColumn: {
    flex: 0.85,
    gap: 6,
  },
  yearColumn: {
    flex: 1.15,
    gap: 6,
  },
  fieldLabel: {
    color: MinimalPalette.inkSecondary,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  inputBox: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    backgroundColor: MinimalPalette.surfaceMuted,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  inputBoxFilled: {
    borderColor: MinimalPalette.blueBorder,
    backgroundColor: MinimalPalette.surface,
  },
  inputBoxError: {
    borderColor: '#DC2626',
  },
  monthButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  monthValue: {
    color: MinimalPalette.ink,
    fontSize: 16,
    fontWeight: '600',
  },
  placeholderText: {
    color: MinimalPalette.inkMuted,
    fontWeight: '500',
  },
  textInput: {
    color: MinimalPalette.ink,
    fontSize: 16,
    fontWeight: '600',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: MinimalPalette.dangerBg,
    borderColor: MinimalPalette.dangerBorder,
  },
  errorText: {
    flex: 1,
    color: MinimalPalette.dangerText,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  ctaButton: {
    height: 54,
    borderRadius: 15,
    backgroundColor: MinimalPalette.bluePrimary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  ctaPressed: {
    backgroundColor: MinimalPalette.blueDeep,
    transform: [{ scale: 0.99 }],
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  privacyText: {
    color: MinimalPalette.inkMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  examplesSection: {
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: MinimalPalette.divider,
    gap: 10,
  },
  examplesLabel: {
    color: MinimalPalette.inkMuted,
    fontSize: 12.5,
    fontWeight: '600',
  },
  examplesRow: {
    flexDirection: 'row',
    gap: 8,
    paddingRight: 8,
  },
  exampleChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    backgroundColor: MinimalPalette.blueSoft,
  },
  exampleChipText: {
    color: MinimalPalette.blueDeep,
    fontSize: 12.5,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.72,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalSheet: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: MinimalPalette.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    padding: 20,
    gap: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    color: MinimalPalette.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: MinimalPalette.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  monthOption: {
    width: '30.5%',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    gap: 2,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
  },
  monthOptionSelected: {
    backgroundColor: MinimalPalette.bluePrimary,
    borderColor: MinimalPalette.bluePrimary,
  },
  monthOptionNum: {
    color: MinimalPalette.inkMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  monthOptionNumSelected: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  monthOptionLabel: {
    color: MinimalPalette.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  monthOptionLabelSelected: {
    color: '#FFFFFF',
  },
});
