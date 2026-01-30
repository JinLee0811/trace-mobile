import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Entry } from '../types';
import { colors, spacing, typography } from '../theme';
import { Card } from './Card';

type EntryCardProps = {
  entry: Entry;
  onPress: () => void;
};

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

export const EntryCard: React.FC<EntryCardProps> = ({ entry, onPress }) => (
  <Pressable onPress={onPress}>
    <Card style={styles.card}>
      <View style={styles.row}>
        <Image source={entry.media[0].source} style={styles.thumbnail} />
        <View style={styles.content}>
          <Text style={styles.date}>{formatDate(entry.date)}</Text>
          <Text style={styles.title}>{entry.title}</Text>
          <Text style={styles.preview} numberOfLines={2}>
            {entry.preview}
          </Text>
        </View>
      </View>
    </Card>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: 16,
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
  date: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  title: {
    fontSize: typography.sizes.md,
    color: colors.text,
    fontWeight: typography.weights.semibold,
    marginBottom: spacing.xs,
  },
  preview: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    lineHeight: 18,
  },
});
