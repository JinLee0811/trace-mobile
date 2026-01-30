import React from "react";
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../theme";

type WalkSummary = {
  minutes: number;
  distanceKm: number;
};

type WalkModeCardProps = {
  isWalking: boolean;
  walkSummary: WalkSummary | null;
  walkImageSource: ImageSourcePropType;
  walkSummaryImageSource: ImageSourcePropType;
  currentDistanceKm: number;
  elapsedDisplay: string;
  onStart: () => void;
  onEnd: () => void;
  onResetSummary: () => void;
};

export const WalkModeCard: React.FC<WalkModeCardProps> = ({
  isWalking,
  walkSummary,
  walkImageSource,
  walkSummaryImageSource,
  currentDistanceKm,
  elapsedDisplay,
  onStart,
  onEnd,
  onResetSummary,
}) => (
  <View style={styles.section}>
    {walkSummary && !isWalking ? (
      <View style={styles.summaryCard}>
        <Image source={walkSummaryImageSource} style={styles.summaryImage} />
        <View style={styles.summaryMetrics}>
          <View style={styles.metric}>
            <Text style={styles.metricValue}>{walkSummary.distanceKm.toFixed(1)}</Text>
            <Text style={styles.metricUnit}>KM</Text>
          </View>
          <View style={styles.metricDivider} />
          <View style={styles.metric}>
            <Text style={styles.metricValue}>{walkSummary.minutes}</Text>
            <Text style={styles.metricUnit}>MIN</Text>
          </View>
        </View>
        <Pressable style={styles.summaryButton} onPress={onResetSummary}>
          <Text style={styles.summaryButtonText}>Back to start</Text>
        </Pressable>
      </View>
    ) : (
      <View style={styles.cardBase}>
        {!isWalking ? (
          <>
            <Image source={walkImageSource} style={styles.image} />
            <View style={styles.overlay} />
            <View style={styles.content}>
              <Text style={styles.title}>The path we walk together</Text>
              <Pressable style={styles.button} onPress={onStart}>
                <Text style={styles.buttonText}>Start walking</Text>
              </Pressable>
            </View>
          </>
        ) : (
          <View style={styles.activeContent}>
            <View style={styles.pill}>
              <View style={styles.pillDot} />
              <Text style={styles.pillText}>Recording path</Text>
            </View>
            <View style={styles.metricRow}>
              <View style={styles.metric}>
                <Text style={styles.metricValue}>{currentDistanceKm.toFixed(1)}</Text>
                <Text style={styles.metricUnit}>KM</Text>
              </View>
              <View style={styles.metricDivider} />
              <View style={styles.metric}>
                <Text style={styles.metricValue}>{elapsedDisplay}</Text>
                <Text style={styles.metricUnit}>TIME</Text>
              </View>
            </View>
            <Text style={styles.activeText}>Walking together</Text>
            <Pressable style={styles.activeButton} onPress={onEnd}>
              <Text style={styles.activeButtonText}>End walk</Text>
            </Pressable>
          </View>
        )}
      </View>
    )}
  </View>
);

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.xl,
  },
  cardBase: {
    borderRadius: 22,
    overflow: "hidden",
    aspectRatio: 16 / 9,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  content: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
    padding: spacing.lg,
  },
  title: {
    fontSize: typography.sizes.md,
    color: "#FFFFFF",
    fontWeight: typography.weights.medium,
    marginBottom: spacing.sm,
  },
  button: {
    alignSelf: "flex-start",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  buttonText: {
    fontSize: typography.sizes.sm,
    color: "#FFFFFF",
    fontWeight: typography.weights.medium,
  },
  activeContent: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.card,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginBottom: spacing.lg,
  },
  pillDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#8B8578",
    marginRight: spacing.xs,
  },
  pillText: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  metricRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  metric: {
    alignItems: "center",
    minWidth: 64,
  },
  metricValue: {
    fontSize: typography.sizes.xxl,
    color: colors.text,
    fontWeight: typography.weights.regular,
  },
  metricUnit: {
    marginTop: spacing.xs,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    letterSpacing: 2,
  },
  metricDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
  },
  activeText: {
    fontSize: typography.sizes.md,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  activeButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    backgroundColor: "#8B8578",
  },
  activeButtonText: {
    fontSize: typography.sizes.sm,
    color: "#FFFFFF",
    fontWeight: typography.weights.medium,
  },
  summaryCard: {
    borderRadius: 22,
    backgroundColor: colors.card,
    padding: spacing.lg,
    alignItems: "center",
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  summaryImage: {
    width: "100%",
    height: 140,
    borderRadius: 16,
    marginBottom: spacing.lg,
  },
  summaryMetrics: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  summaryButton: {
    alignSelf: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryButtonText: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    fontWeight: typography.weights.medium,
  },
});
