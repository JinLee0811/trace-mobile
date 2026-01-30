import React from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppHeader } from "../components/AppHeader";
import { useDiary } from "../store/DiaryContext";
import { colors, spacing, typography } from "../theme";
import { RootStackParamList, TabParamList } from "../navigation/types";

type FootprintNav = BottomTabNavigationProp<TabParamList, "Walk">;

export const FootprintScreen = () => {
  const navigation = useNavigation<FootprintNav>();
  const rootNavigation = navigation.getParent<NativeStackNavigationProp<RootStackParamList>>();
  const { entries } = useDiary();

  const footprints = entries.filter((entry) => entry.walkImage);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <AppHeader title='Footprint' />

        {footprints.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No footprints yet</Text>
            <Text style={styles.emptyText}>
              Start a walk from Home. The path will appear here.
            </Text>
          </View>
        ) : (
          <FlatList
            data={footprints}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <Pressable
                style={styles.listItem}
                onPress={() => rootNavigation?.navigate("FootprintDetail", { entryId: item.id })}>
                <Image source={item.walkImage} style={styles.listImage} />
                <View style={styles.listMeta}>
                  <Text style={styles.listDate}>
                    {new Date(item.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </Text>
                  <Text style={styles.listMemo} numberOfLines={2}>
                    {item.note ?? item.preview}
                  </Text>
                </View>
              </Pressable>
            )}
          />
        )}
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
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
  },
  emptyTitle: {
    fontSize: typography.sizes.md,
    color: colors.text,
    fontWeight: typography.weights.medium,
    marginBottom: spacing.sm,
  },
  emptyText: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    textAlign: "center",
    lineHeight: 20,
  },
  listContent: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: spacing.sm,
    marginBottom: spacing.md,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  listImage: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: colors.background,
  },
  listMeta: {
    flex: 1,
    marginLeft: spacing.md,
  },
  listDate: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: spacing.xs,
  },
  listMemo: {
    fontSize: typography.sizes.sm,
    color: colors.text,
    lineHeight: 20,
  },
});
