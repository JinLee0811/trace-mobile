import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

type AppHeaderProps = {
  title?: string;
  subtitle?: string;
};

export const AppHeader: React.FC<AppHeaderProps> = ({ title, subtitle }) => (
  <View style={styles.container}>
    <Text style={styles.appName}>TRACE</Text>
    {title ? <Text style={styles.title}>{title}</Text> : null}
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  appName: {
    fontSize: typography.sizes.xs,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: typography.sizes.xl,
    color: colors.text,
    fontWeight: typography.weights.semibold,
  },
  subtitle: {
    marginTop: spacing.xs,
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
  },
});
