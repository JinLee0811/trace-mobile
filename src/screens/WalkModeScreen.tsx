import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { AppHeader } from "../components/AppHeader";
import { PrimaryButton } from "../components/PrimaryButton";
import { useDiary } from "../store/DiaryContext";
import { colors, spacing, typography } from "../theme";
import { RootStackParamList, TabParamList } from "../navigation/types";

type WalkNav = BottomTabNavigationProp<TabParamList, "Walk">;

export const WalkModeScreen = () => {
  const navigation = useNavigation<WalkNav>();
  const rootNavigation = navigation.getParent<NativeStackNavigationProp<RootStackParamList>>();
  const { isWalking, startWalk, endWalk, pendingWalkImage } = useDiary();

  const handleStart = () => {
    startWalk();
  };

  const handleEndWalk = () => {
    endWalk();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <AppHeader title='Walk mode' subtitle='A quiet way to remember the path.' />

        <View style={styles.body}>
          {isWalking ? (
            <>
              <Text style={styles.status}>Walking with your dog…</Text>
              <Text style={styles.helper}>
                Keep the moment light. You can capture a photo anytime.
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.status}>Walk mode is ready</Text>
              <Text style={styles.helper}>
                {pendingWalkImage
                  ? "Today’s walk is saved. Add it when you write."
                  : "Start a walk when you’re ready."}
              </Text>
            </>
          )}
        </View>

        <View style={styles.actions}>
          {isWalking ? (
            <>
              <Pressable
                style={styles.cameraButton}
                onPress={() => rootNavigation?.navigate("CreateEntry")}>
                <Feather name='camera' size={16} color={colors.textMuted} />
                <Text style={styles.cameraText}>Open camera</Text>
              </Pressable>
              <PrimaryButton label='End walk' onPress={handleEndWalk} />
            </>
          ) : (
            <Pressable style={styles.startButton} onPress={handleStart}>
              <View style={styles.startRow}>
                <View style={styles.startIcon}>
                  <Feather name='activity' size={16} color={colors.text} />
                </View>
                <Text style={styles.startText}>Start walk mode</Text>
              </View>
            </Pressable>
          )}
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
    justifyContent: "space-between",
  },
  body: {
    flex: 1,
    justifyContent: "center",
  },
  status: {
    fontSize: typography.sizes.lg,
    color: colors.text,
    fontWeight: typography.weights.semibold,
    marginBottom: spacing.sm,
  },
  helper: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    lineHeight: 20,
  },
  actions: {
    paddingBottom: spacing.lg,
  },
  cameraButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
  },
  cameraText: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    marginLeft: spacing.sm,
  },
  startButton: {
    backgroundColor: colors.card,
    borderRadius: 18,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  startRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  startIcon: {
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
  startText: {
    fontSize: typography.sizes.sm,
    color: colors.text,
    fontWeight: typography.weights.medium,
  },
});
