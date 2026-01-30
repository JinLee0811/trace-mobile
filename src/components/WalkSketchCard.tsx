import React from "react";
import { StyleSheet, View } from "react-native";
import { colors, spacing } from "../theme";

export const WalkSketchCard = () => (
  <View style={styles.canvas}>
    <View style={[styles.line, styles.lineOne]} />
    <View style={[styles.line, styles.lineTwo]} />
    <View style={[styles.line, styles.lineThree]} />
  </View>
);

const styles = StyleSheet.create({
  canvas: {
    height: 90,
    borderRadius: 12,
    backgroundColor: colors.card,
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
    marginTop: spacing.md,
  },
  line: {
    borderBottomWidth: 2,
    borderBottomColor: colors.accent,
    position: "absolute",
  },
  lineOne: {
    width: "70%",
    left: spacing.lg,
    top: 24,
    transform: [{ rotate: "-2deg" }],
  },
  lineTwo: {
    width: "55%",
    right: spacing.lg,
    top: 42,
    transform: [{ rotate: "3deg" }],
  },
  lineThree: {
    width: "65%",
    left: spacing.xl,
    top: 60,
    transform: [{ rotate: "-1deg" }],
  },
});
