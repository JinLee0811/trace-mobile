import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppHeader } from "../components/AppHeader";
import { SectionHeader } from "../components/SectionHeader";
import { useDiary } from "../store/DiaryContext";
import { colors, spacing, typography } from "../theme";

export const SettingsScreen = () => {
  const { pet, updatePet } = useDiary();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <AppHeader title='Settings' />

        <SectionHeader title='Your dogs' />
        <View style={styles.card}>
          {pet.dogs.map((name, index) => (
            <View key={`dog-${index}`} style={styles.inputRow}>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={(text) => {
                  const next = [...pet.dogs];
                  next[index] = text;
                  updatePet({ dogs: next });
                }}
              />
            </View>
          ))}
          <Pressable style={styles.linkRow} onPress={() => updatePet({ dogs: [...pet.dogs, ""] })}>
            <Text style={styles.linkText}>Add another dog</Text>
          </Pressable>
        </View>

        <SectionHeader title='Owner nickname' />
        <View style={styles.card}>
          <TextInput
            style={styles.input}
            value={pet.ownerNickname}
            onChangeText={(text) => updatePet({ ownerNickname: text })}
          />
          <Text style={styles.helperText}>This is how your dog refers to you in the diary.</Text>
        </View>

        <SectionHeader title='About TRACE' />
        <View style={styles.card}>
          <Text style={styles.aboutText}>
            TRACE is a gentle space to keep the small moments that make a life together feel steady.
          </Text>
        </View>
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
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: 14,
    padding: spacing.sm,
    fontSize: typography.sizes.sm,
    color: colors.text,
  },
  inputRow: {
    marginBottom: spacing.sm,
  },
  linkRow: {
    marginTop: spacing.sm,
  },
  linkText: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
  },
  helperText: {
    marginTop: spacing.sm,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
  },
  aboutText: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    lineHeight: 20,
  },
});
