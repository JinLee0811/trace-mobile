import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

type SegmentedOption<T> = {
  label: string;
  value: T;
};

type SegmentedControlProps<T> = {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
};

export const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) => (
  <View style={styles.container}>
    {options.map((option) => {
      const selected = option.value === value;
      return (
        <Pressable
          key={option.value}
          style={[styles.option, selected && styles.optionSelected]}
          onPress={() => onChange(option.value)}
        >
          <Text style={[styles.text, selected && styles.textSelected]}>
            {option.label}
          </Text>
        </Pressable>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.chip,
    borderRadius: 18,
    padding: spacing.xs,
  },
  option: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: 16,
    alignItems: 'center',
  },
  optionSelected: {
    backgroundColor: colors.card,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  text: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    fontWeight: typography.weights.medium,
  },
  textSelected: {
    color: colors.text,
  },
});
