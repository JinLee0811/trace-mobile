import React, { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { AppHeader } from "../components/AppHeader";
import { EntryCard } from "../components/EntryCard";
import { PrimaryButton } from "../components/PrimaryButton";
import { SectionHeader } from "../components/SectionHeader";
import { useDiary } from "../store/DiaryContext";
import { colors, spacing, typography } from "../theme";
import { RootStackParamList, TabParamList } from "../navigation/types";

type HomeNav = BottomTabNavigationProp<TabParamList, "Home">;

export const HomeScreen = () => {
  const navigation = useNavigation<HomeNav>();
  const rootNavigation = navigation.getParent<NativeStackNavigationProp<RootStackParamList>>();
  const { entries, startWalk } = useDiary();
  const [sheetVisible, setSheetVisible] = useState(false);

  const recentEntries = entries.slice(0, 2);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <AppHeader title='Home' />

        <View style={styles.captureCard}>
          <Text style={styles.captureTitle}>Capture</Text>
          <Text style={styles.captureSubtitle}>Keep a small moment, softly.</Text>
          <View style={styles.captureRow}>
            <Pressable style={styles.captureButton} onPress={() => setSheetVisible(true)}>
              <Feather name='camera' size={20} color={colors.text} />
              <Text style={styles.captureIconLabel}>Camera</Text>
            </Pressable>
            <Pressable
              style={[styles.captureButton, styles.captureButtonRight]}
              onPress={() => setSheetVisible(true)}>
              <Feather name='image' size={20} color={colors.text} />
              <Text style={styles.captureIconLabel}>Album</Text>
            </Pressable>
          </View>
        </View>

        <Pressable
          style={styles.walkModeButton}
          onPress={() => {
            startWalk();
            navigation.navigate("Walk");
          }}>
          <View style={styles.walkModeRow}>
            <View style={styles.walkModeIcon}>
              <Feather name='activity' size={16} color={colors.text} />
            </View>
            <Text style={styles.walkModeText}>Start walk mode</Text>
          </View>
        </Pressable>

        <SectionHeader title='Recent' />
        {recentEntries.map((entry) => (
          <EntryCard
            key={entry.id}
            entry={entry}
            onPress={() => rootNavigation?.navigate("EntryDetail", { entryId: entry.id })}
          />
        ))}

        <Pressable onPress={() => navigation.navigate("Timeline")}>
          <View style={styles.timelineLink}>
            <Text style={styles.timelineText}>This dog's time</Text>
            <Text style={styles.timelineStat}>128 days saved</Text>
          </View>
        </Pressable>

        <Modal animationType='fade' transparent visible={sheetVisible}>
          <View style={styles.sheetOverlay}>
            <Pressable style={StyleSheet.absoluteFill} onPress={() => setSheetVisible(false)} />
            <View style={styles.sheet}>
              <Text style={styles.sheetTitle}>Add a photo</Text>
              <Pressable
                style={styles.sheetOption}
                onPress={() => {
                  setSheetVisible(false);
                  rootNavigation?.navigate("CreateEntry");
                }}>
                <Text style={styles.sheetOptionText}>Take Photo</Text>
              </Pressable>
              <Pressable
                style={styles.sheetOption}
                onPress={() => {
                  setSheetVisible(false);
                  rootNavigation?.navigate("CreateEntry");
                }}>
                <Text style={styles.sheetOptionText}>Choose from Library</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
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
  captureCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  captureTitle: {
    fontSize: typography.sizes.lg,
    color: colors.text,
    fontWeight: typography.weights.semibold,
  },
  captureSubtitle: {
    marginTop: spacing.xs,
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  captureRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  captureButton: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.sm,
    alignItems: "center",
    backgroundColor: colors.background,
  },
  captureButtonRight: {
    marginLeft: spacing.sm,
  },
  captureIconLabel: {
    marginTop: spacing.sm,
    fontSize: typography.sizes.sm,
    color: colors.text,
    fontWeight: typography.weights.medium,
  },
  walkModeButton: {
    backgroundColor: colors.card,
    borderRadius: 18,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
  },
  walkModeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  walkModeIcon: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.sm,
    backgroundColor: colors.background,
  },
  walkModeText: {
    fontSize: typography.sizes.sm,
    color: colors.text,
    fontWeight: typography.weights.medium,
  },
  timelineLink: {
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  timelineText: {
    fontSize: typography.sizes.md,
    color: colors.text,
    fontWeight: typography.weights.medium,
  },
  timelineStat: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  sheetOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: colors.card,
    padding: spacing.lg,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  sheetTitle: {
    fontSize: typography.sizes.md,
    color: colors.text,
    fontWeight: typography.weights.medium,
    marginBottom: spacing.md,
  },
  sheetOption: {
    paddingVertical: spacing.sm,
  },
  sheetOptionText: {
    fontSize: typography.sizes.md,
    color: colors.text,
  },
});
