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
            <View style={styles.statsRow}>
              <Text style={styles.statsText}>Days · {entries.length}</Text>
              <Text style={styles.statsDot}>·</Text>
              <Text style={styles.statsText}>Memories · {entries.length}</Text>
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
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.xs,
  },
  statsText: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    letterSpacing: 0.6,
  },
  statsDot: {
    marginHorizontal: spacing.xs,
    color: colors.textMuted,
  },
  gridRow: {
    justifyContent: "flex-start",
    columnGap: spacing.sm,
  },
  gridItem: {
    width: "31%",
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
});
