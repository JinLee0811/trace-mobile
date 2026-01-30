import { ImageSourcePropType } from "react-native";

export type Perspective = "dog" | "owner";
export type Tone = "Attached" | "Calm" | "Reserved";

export type Media = {
  id: string;
  source: ImageSourcePropType;
};

export type Diary = {
  perspective: Perspective;
  tone: Tone;
  text: string;
};

export type Entry = {
  id: string;
  date: string;
  title: string;
  preview: string;
  media: Media[];
  diaries: Diary[];
  note?: string;
  walkImage?: ImageSourcePropType;
  walkDistanceKm?: number;
  walkDurationMin?: number;
};

export type Pet = {
  dogs: string[];
  ownerNickname: string;
  defaultTone: Tone;
};
