import React, { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { AppHeader } from "../components/AppHeader";
import { PrimaryButton } from "../components/PrimaryButton";
import { placeholderImage } from "../data/placeholders";
import { useDiary } from "../store/DiaryContext";
import { colors, spacing, typography } from "../theme";
import { RootStackParamList } from "../navigation/types";

type CreateEntryNav = NativeStackNavigationProp<RootStackParamList, "CreateEntry">;

export const CreateEntryScreen = () => {
  const navigation = useNavigation<CreateEntryNav>();
  const { createEntry, pendingWalkImage } = useDiary();
  const [photos, setPhotos] = useState([placeholderImage, placeholderImage]);
  const [useAiDraft, setUseAiDraft] = useState(true);
  const [note, setNote] = useState("");
  const [includeWalkImage, setIncludeWalkImage] = useState(!!pendingWalkImage);

  const aiDraft = "We moved slowly today, keeping close and letting the light guide the walk.";

  const addPhoto = () => setPhotos((prev) => [...prev, placeholderImage]);

  const handleCreate = () => {
    const noteText = useAiDraft ? aiDraft : note;
    const entry = createEntry({
      mediaCount: photos.length,
      note: noteText,
      includeWalkImage,
    });
    navigation.replace("EntryDetail", { entryId: entry.id });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <AppHeader title='New Entry' subtitle='Start with a quiet memory.' />

        <View style={styles.photoGrid}>
          {photos.map((photo, index) => (
            <Image key={`photo-${index}`} source={photo} style={styles.photoItem} />
          ))}
        </View>
        <Pressable style={styles.addMore} onPress={addPhoto}>
          <Text style={styles.addMoreText}>Add more photos</Text>
        </Pressable>

        {pendingWalkImage ? (
          <Pressable style={styles.walkToggle} onPress={() => setIncludeWalkImage((prev) => !prev)}>
            <View style={[styles.walkCheckbox, includeWalkImage && styles.walkCheckboxActive]} />
            <Text style={styles.walkToggleText}>Include today’s walk</Text>
          </Pressable>
        ) : null}

        <View style={styles.section}>
          <Text style={styles.label}>Your note (optional)</Text>
          <TextInput
            style={[styles.input, useAiDraft && styles.inputMuted]}
            placeholder='A small detail you want to keep.'
            placeholderTextColor={colors.textMuted}
            value={useAiDraft ? aiDraft : note}
            onChangeText={setNote}
            editable={!useAiDraft}
            multiline
          />
          <Pressable
            style={styles.linkRow}
            onPress={() =>
              setUseAiDraft((prev) => {
                const next = !prev;
                if (next) {
                  setNote("");
                }
                return next;
              })
            }>
            <Text style={styles.linkText}>{useAiDraft ? "Write it yourself" : "Use AI draft"}</Text>
          </Pressable>
        </View>

        <PrimaryButton label='Create memory' onPress={handleCreate} />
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
  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: spacing.md,
    justifyContent: "space-between",
  },
  photoItem: {
    width: "31%",
    aspectRatio: 1,
    borderRadius: 14,
    backgroundColor: colors.chip,
    marginBottom: spacing.sm,
  },
  addMore: {
    marginBottom: spacing.lg,
  },
  addMoreText: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
  },
  walkToggle: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  walkCheckbox: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
    backgroundColor: colors.card,
  },
  walkCheckboxActive: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  walkToggleText: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
  },
  section: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: spacing.md,
    fontSize: typography.sizes.sm,
    color: colors.text,
    minHeight: 120,
  },
  inputMuted: {
    color: colors.textMuted,
  },
  linkRow: {
    marginTop: spacing.sm,
  },
  linkText: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
  },
});
