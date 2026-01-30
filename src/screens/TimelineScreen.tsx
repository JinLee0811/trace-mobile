import React from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppHeader } from "../components/AppHeader";
import { useDiary } from "../store/DiaryContext";
import { colors, spacing, typography } from "../theme";
import { RootStackParamList } from "../navigation/types";

type TimelineNav = NativeStackNavigationProp<RootStackParamList>;

export const TimelineScreen = () => {
  const navigation = useNavigation<TimelineNav>();
  const { entries } = useDiary();

  const feed = entries
    .map((entry) => ({
      entry,
      image: entry.media[0]?.source ?? entry.walkImage ?? null,
    }))
    .filter((item) => item.image);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <FlatList
        data={feed}
        keyExtractor={(item) => item.entry.id}
        contentContainerStyle={styles.content}
        style={styles.container}
        ListHeaderComponent={
          <View style={styles.header}>
            <AppHeader title='Timeline' />
            <View style={styles.statsCard}>
              <View style={styles.statBlock}>
                <Text style={styles.statValue}>{entries.length}</Text>
                <Text style={styles.statLabel}>DAYS</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBlock}>
                <Text style={styles.statValue}>{entries.length}</Text>
                <Text style={styles.statLabel}>MEMORIES</Text>
              </View>
            </View>
          </View>
        }
        numColumns={3}
        columnWrapperStyle={styles.gridRow}
        renderItem={({ item }) => (
          <Pressable
            style={styles.gridItem}
            onPress={() => navigation.navigate("EntryDetail", { entryId: item.entry.id })}>
            <Image source={item.image!} style={styles.gridImage} />
          </Pressable>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListFooterComponent={<Text style={styles.footerText}>Time passes. Moments stay.</Text>}
      />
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
  header: {
    marginBottom: spacing.lg,
    alignItems: "stretch",
  },
  statsCard: {
    width: "100%",
    backgroundColor: colors.card,
    borderRadius: 18,
    paddingVertical: spacing.md,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  statBlock: {
    alignItems: "center",
  },
  statValue: {
    fontSize: typography.sizes.xl,
    color: colors.text,
    fontWeight: typography.weights.semibold,
  },
  statLabel: {
    marginTop: spacing.xs,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    letterSpacing: 1.2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: colors.border,
  },
  gridRow: {
    justifyContent: "space-between",
  },
  gridItem: {
    width: "31.5%",
    aspectRatio: 1,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: colors.card,
  },
  gridImage: {
    width: "100%",
    height: "100%",
  },
  separator: {
    height: spacing.sm,
  },
  footerText: {
    textAlign: "center",
    marginTop: spacing.lg,
    color: colors.textMuted,
    fontSize: typography.sizes.sm,
  },
});
