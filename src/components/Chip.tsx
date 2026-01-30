import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { colors, spacing, typography } from "../theme";

type ChipProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export const Chip: React.FC<ChipProps> = ({ label, selected, onPress }) => (
  <Pressable style={[styles.chip, selected && styles.selected]} onPress={onPress}>
    <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  chip: {
    backgroundColor: colors.chip,
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  selected: {
    backgroundColor: colors.chipActive,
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
