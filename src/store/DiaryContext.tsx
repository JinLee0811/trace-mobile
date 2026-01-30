import React, { createContext, useContext, useMemo, useState } from "react";
import { ImageSourcePropType } from "react-native";
import { seedEntries } from "../data/mockEntries";
import { placeholderImage, walkPlaceholderImage } from "../data/placeholders";
import { Entry, Perspective, Pet, Tone } from "../types";

type NewEntryInput = {
  mediaCount: number;
  note?: string;
  includeWalkImage?: boolean;
  ownerNickname?: string;
};

type DiaryContextValue = {
  entries: Entry[];
  pet: Pet;
  createEntry: (input: NewEntryInput) => Entry;
  startWalk: () => void;
  endWalk: (summary?: { minutes: number; distanceKm: number }) => void;
  isWalking: boolean;
  pendingWalkImage: ImageSourcePropType | null;
  updatePet: (updates: Partial<Pet>) => void;
};

const DiaryContext = createContext<DiaryContextValue | undefined>(undefined);

const buildDiaryCopy = (ownerNickname: string) => ({
  dog: {
    Attached: `I stayed close to ${ownerNickname} today. Being near felt easiest and warm.`,
    Calm: "The sunlight was soft and my steps were slow. Everything felt steady.",
    Reserved: "I moved quietly and watched more than I walked. The day felt gentle.",
  },
  owner: {
    Attached: "We stayed close and unhurried. The rhythm felt like home.",
    Calm: "We walked slowly and let the day stay light. That was enough.",
    Reserved: "We kept it simple and quiet, ending the day softly.",
  },
});

const entryTitles = [
  "We walked with Mum today",
  "A warm afternoon by the window",
  "A slow loop and a soft rest",
  "A small treat after the walk",
];

const entryPreviews = [
  "We went to the small park with Mum. The air felt calm and easy.",
  "Mum shared a little snack. I ate slowly and stayed close.",
  "I sat by the window for a while. It was warm and quiet.",
];

const todayKey = () => new Date().toISOString().split("T")[0];

const buildEntry = (
  input: NewEntryInput,
  index: number,
  defaultTone: Tone,
  walkImage?: ImageSourcePropType,
  walkSummary?: { minutes: number; distanceKm: number },
): Entry => {
  const date = new Date();
  const tone = defaultTone;
  const title = entryTitles[index % entryTitles.length];
  const preview = entryPreviews[index % entryPreviews.length];

  const diaries = (["dog", "owner"] as Perspective[]).map((perspective) => ({
    perspective,
    tone,
    text: buildDiaryCopy(input.ownerNickname ?? "Mum")[perspective][tone],
  }));

  return {
    id: `entry-new-${date.getTime()}`,
    date: todayKey(),
    title,
    preview,
    media: Array.from({ length: input.mediaCount || 1 }).map((_, mediaIndex) => ({
      id: `media-new-${date.getTime()}-${mediaIndex}`,
      source: placeholderImage,
    })),
    diaries,
    note: input.note?.trim() ? input.note : undefined,
    walkImage,
    walkDistanceKm: walkSummary?.distanceKm,
    walkDurationMin: walkSummary?.minutes,
  };
};

export const DiaryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [entries, setEntries] = useState<Entry[]>(seedEntries);
  const [pet, setPet] = useState<Pet>({
    dogs: ["Milo", "Coco"],
    ownerNickname: "Mum",
    defaultTone: "Calm",
  });
  const [isWalking, setIsWalking] = useState(false);
  const [pendingWalkImage, setPendingWalkImage] = useState<ImageSourcePropType | null>(null);
  const [pendingWalkSummary, setPendingWalkSummary] = useState<{
    minutes: number;
    distanceKm: number;
  } | null>(null);

  const createEntry = (input: NewEntryInput) => {
    const includeWalk = !!(input.includeWalkImage && pendingWalkImage);
    const newEntry = buildEntry(
      { ...input, ownerNickname: pet.ownerNickname },
      entries.length,
      pet.defaultTone,
      includeWalk ? (pendingWalkImage ?? undefined) : undefined,
      includeWalk ? pendingWalkSummary ?? undefined : undefined,
    );
    const today = todayKey();
    const existingIndex = entries.findIndex((item) => item.date === today);

    if (existingIndex >= 0) {
      const existing = entries[existingIndex];
      const mergedMedia = [...existing.media, ...newEntry.media];
      const updated: Entry = {
        ...existing,
        title: newEntry.title,
        preview: newEntry.preview,
        diaries: newEntry.diaries,
        note: newEntry.note ?? existing.note,
        media: mergedMedia,
        walkImage: includeWalk ? newEntry.walkImage : existing.walkImage,
        walkDistanceKm: includeWalk ? newEntry.walkDistanceKm : existing.walkDistanceKm,
        walkDurationMin: includeWalk ? newEntry.walkDurationMin : existing.walkDurationMin,
      };

      setEntries((prev) => {
        const next = [...prev];
        next[existingIndex] = updated;
        return next;
      });

      if (includeWalk) {
        setPendingWalkImage(null);
        setPendingWalkSummary(null);
      }
      return updated;
    }

    setEntries((prev) => [newEntry, ...prev]);
    if (includeWalk) {
      setPendingWalkImage(null);
      setPendingWalkSummary(null);
    }
    return newEntry;
  };

  const startWalk = () => {
    setIsWalking(true);
  };

  const endWalk = (summary?: { minutes: number; distanceKm: number }) => {
    setIsWalking(false);
    if (!pendingWalkImage) {
      setPendingWalkImage(walkPlaceholderImage);
    }
    if (!pendingWalkSummary) {
      setPendingWalkSummary(summary ?? { minutes: 12, distanceKm: 0.8 });
    }
  };

  const updatePet = (updates: Partial<Pet>) => {
    setPet((prev) => ({ ...prev, ...updates }));
  };

  const value = useMemo(
    () => ({
      entries,
      pet,
      createEntry,
      startWalk,
      endWalk,
      isWalking,
      pendingWalkImage,
      updatePet,
    }),
    [entries, pet, isWalking, pendingWalkImage, pendingWalkSummary],
  );

  return <DiaryContext.Provider value={value}>{children}</DiaryContext.Provider>;
};

export const useDiary = () => {
  const context = useContext(DiaryContext);
  if (!context) {
    throw new Error("useDiary must be used within DiaryProvider");
  }
  return context;
};
