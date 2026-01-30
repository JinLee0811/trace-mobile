import React, { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RouteProp, useRoute } from "@react-navigation/native";
import { useDiary } from "../store/DiaryContext";
import { AppHeader } from "../components/AppHeader";
import { colors, spacing, typography } from "../theme";
import { Perspective } from "../types";
import { RootStackParamList } from "../navigation/types";

type EntryDetailRoute = RouteProp<RootStackParamList, "EntryDetail">;

export const EntryDetailScreen = () => {
  const { params } = useRoute<EntryDetailRoute>();
  const { entries, pet } = useDiary();
  const entry = entries.find((item) => item.id === params.entryId);
  const [perspective, setPerspective] = useState<Perspective>("dog");
  const { width } = useWindowDimensions();

  const diary = useMemo(() => {
    if (!entry) return undefined;
    return entry.diaries.find((item) => item.perspective === perspective) ?? entry.diaries[0];
  }, [entry, perspective]);

  const showWalkImage =
    !!entry?.walkImage && entry.media.some((media) => media.source !== entry.walkImage);

  if (!entry) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Entry not found.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <AppHeader title='Entry' />
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.carousel}>
          {entry.media.map((item) => (
            <Image
              key={item.id}
              source={item.source}
              style={[styles.carouselImage, { width: width - spacing.lg * 2 }]}
            />
          ))}
        </ScrollView>

        <Text style={styles.title}>{entry.title}</Text>
        <Text style={styles.dogNames}>{pet.dogs.join(" · ")}</Text>
        <View style={styles.viewToggle}>
          <Pressable onPress={() => setPerspective(perspective === "dog" ? "owner" : "dog")}>
            <Text style={styles.viewToggleText}>
              {perspective === "dog" ? "View owner's memory" : "Back to dog's memory"}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.diaryText}>{diary?.text}</Text>

        {showWalkImage ? <Image source={entry.walkImage} style={styles.walkImage} /> : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  carousel: {
    marginBottom: spacing.lg,
  },
  carouselImage: {
    height: 200,
    borderRadius: 18,
    marginRight: spacing.md,
  },
  title: {
    fontSize: typography.sizes.xl,
    color: colors.text,
    fontWeight: typography.weights.semibold,
    marginBottom: spacing.xs,
  },
  dogNames: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  viewToggle: {
    marginBottom: spacing.lg,
  },
  viewToggleText: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    letterSpacing: 0.3,
  },
  diaryText: {
    fontSize: typography.sizes.md,
    color: colors.text,
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
  walkImage: {
    width: "100%",
    height: 160,
    borderRadius: 14,
    marginBottom: spacing.lg,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  emptyText: {
    color: colors.textMuted,
  },
});
