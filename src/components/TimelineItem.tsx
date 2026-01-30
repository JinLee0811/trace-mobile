import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Entry } from '../types';
import { colors, spacing, typography } from '../theme';

type TimelineItemProps = {
  entry: Entry;
  onPress: () => void;
};

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

export const TimelineItem: React.FC<TimelineItemProps> = ({
  entry,
  onPress,
}) => (
  <Pressable onPress={onPress} style={styles.container}>
    <Image source={entry.media[0].source} style={styles.thumbnail} />
    <View style={styles.content}>
      <Text style={styles.date}>{formatDate(entry.date)}</Text>
      <Text style={styles.title}>{entry.title}</Text>
      <Text style={styles.preview} numberOfLines={1}>
        {entry.preview}
      </Text>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  thumbnail: {
    width: 46,
    height: 46,
    borderRadius: 14,
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
    paddingBottom: spacing.sm,
  },
  date: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1.1,
  },
  title: {
    fontSize: typography.sizes.md,
    color: colors.text,
    fontWeight: typography.weights.medium,
    marginTop: spacing.xs,
  },
  preview: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
});
