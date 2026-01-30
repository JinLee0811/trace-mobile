import React, { useEffect, useMemo, useState } from "react";
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { AppHeader, WalkModeCard } from "../components";
import { useDiary } from "../store/DiaryContext";
import { walkPlaceholderImage } from "../data/placeholders";
import { colors, spacing, typography } from "../theme";
import { RootStackParamList, TabParamList } from "../navigation/types";

type HomeNav = BottomTabNavigationProp<TabParamList, "Home">;

export const HomeScreen = () => {
  const navigation = useNavigation<HomeNav>();
  const rootNavigation = navigation.getParent<NativeStackNavigationProp<RootStackParamList>>();
  const { startWalk, endWalk, isWalking } = useDiary();
  const [sheetVisible, setSheetVisible] = useState(false);
  const [walkStartedAt, setWalkStartedAt] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [walkSummary, setWalkSummary] = useState<{ minutes: number; distanceKm: number } | null>(
    null,
  );

  const captureImageSource = require("../../assets/home-hero.jpg");
  const walkImageSource = { uri: "https://cdn.imweb.me/thumbnail/20230214/11225520cfc44.jpg" };

  const todayLabel = useMemo(
    () =>
      new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    [],
  );

  useEffect(() => {
    if (!isWalking || !walkStartedAt) {
      return;
    }

    const tick = () => {
      setElapsedSeconds(Math.max(0, Math.floor((Date.now() - walkStartedAt) / 1000)));
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [isWalking, walkStartedAt]);

  const elapsedMinutes = Math.floor(elapsedSeconds / 60);
  const elapsedDisplayMinutes = Math.floor(elapsedSeconds / 60)
    .toString()
    .padStart(2, "0");
  const elapsedDisplaySeconds = (elapsedSeconds % 60).toString().padStart(2, "0");
  const currentDistanceKm = Number((elapsedMinutes * 0.07).toFixed(1));
  const elapsedDisplay = `${elapsedDisplayMinutes}:${elapsedDisplaySeconds}`;

  const handleWalkStart = () => {
    setWalkSummary(null);
    setElapsedSeconds(0);
    setWalkStartedAt(Date.now());
    startWalk();
  };

  const handleWalkEnd = () => {
    const minutes = Math.max(1, elapsedMinutes);
    const distanceKm = Number((minutes * 0.07).toFixed(1));
    setWalkSummary({ minutes, distanceKm });
    setWalkStartedAt(null);
    setElapsedSeconds(0);
    endWalk({ minutes, distanceKm });
  };

  const handleWalkReset = () => {
    setWalkSummary(null);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <AppHeader />

        <View style={styles.heroCard}>
          <Image source={captureImageSource} style={styles.heroImage} />
          <View style={styles.heroOverlay} />
          <Text style={styles.heroCaption}>Capture this moment</Text>
          <Pressable style={styles.cameraButton} onPress={() => setSheetVisible(true)}>
            <Feather name='camera' size={22} color={colors.textMuted} />
          </Pressable>
        </View>

        <WalkModeCard
          isWalking={isWalking}
          walkSummary={walkSummary}
          walkImageSource={walkImageSource}
          walkSummaryImageSource={walkPlaceholderImage}
          currentDistanceKm={currentDistanceKm}
          elapsedDisplay={elapsedDisplay}
          onStart={handleWalkStart}
          onEnd={handleWalkEnd}
          onResetSummary={handleWalkReset}
        />

        <View style={styles.dateRow}>
          <Text style={styles.dateText}>{todayLabel}</Text>
        </View>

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
  heroCard: {
    borderRadius: 28,
    overflow: "hidden",
    aspectRatio: 4 / 5,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
    marginBottom: spacing.xl,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.08)",
  },
  heroCaption: {
    position: "absolute",
    left: spacing.lg,
    bottom: spacing.lg,
    fontSize: typography.sizes.md,
    color: "#FFFFFF",
    fontWeight: typography.weights.medium,
  },
  cameraButton: {
    position: "absolute",
    bottom: spacing.lg,
    right: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  dateRow: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    alignItems: "center",
  },
  dateText: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    letterSpacing: 1.5,
    textTransform: "uppercase",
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
