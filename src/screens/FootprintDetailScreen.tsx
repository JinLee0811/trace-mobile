import React, { useMemo } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RouteProp, useRoute } from "@react-navigation/native";
import { AppHeader } from "../components/AppHeader";
import { useDiary } from "../store/DiaryContext";
import { colors, spacing, typography } from "../theme";
import { RootStackParamList } from "../navigation/types";

type FootprintRoute = RouteProp<RootStackParamList, "FootprintDetail">;

export const FootprintDetailScreen = () => {
  const { params } = useRoute<FootprintRoute>();
  const { entries } = useDiary();
  const entry = useMemo(() => entries.find((item) => item.id === params.entryId), [entries, params]);

  if (!entry || !entry.walkImage) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <View style={styles.container}>
          <AppHeader title='Footprint' />
          <Text style={styles.emptyText}>This footprint is no longer available.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <AppHeader title='Footprint' />
        <Image source={entry.walkImage} style={styles.mapImage} />
        <View style={styles.metaRow}>
          <Text style={styles.dateText}>
            {new Date(entry.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </Text>
          <Text style={styles.memoText}>{entry.note ?? entry.preview}</Text>
          <View style={styles.metaInfo}>
            <Text style={styles.metaText}>
              Distance · {entry.walkDistanceKm?.toFixed(1) ?? "—"} km
            </Text>
            <Text style={styles.metaText}>
              Time · {entry.walkDurationMin ?? "—"} min
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  mapImage: {
    width: "100%",
    height: 240,
    borderRadius: 20,
    backgroundColor: colors.card,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  metaRow: {
    marginTop: spacing.md,
  },
  dateText: {
    fontSize: typography.sizes.sm,
    color: colors.text,
    fontWeight: typography.weights.medium,
  },
  memoText: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    marginTop: spacing.xs,
    lineHeight: 18,
  },
  metaInfo: {
    marginTop: spacing.sm,
  },
  metaText: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  emptyText: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    marginTop: spacing.md,
  },
});
