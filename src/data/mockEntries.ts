import { Entry, Perspective, Tone } from '../types';
import { walkPlaceholderImage } from './placeholders';

const titles = [
  'We walked with Mum today',
  'A warm afternoon by the window',
  'A slow loop and a soft rest',
  'A small treat after the walk',
  'A quiet pause in the kitchen',
  'Sunlight settled on the rug',
  'We stopped to listen to the wind',
  'A gentle hello at the door',
  'A calm nap in the corner',
  'The day felt simple and good',
];

const previews = [
  'We went to the small park with Mum. The air felt calm and easy.',
  'Mum shared a little snack. I ate slowly and stayed close.',
  'I sat by the window for a while. It was warm and quiet.',
  'We paused at the corner and watched the light change.',
  'Back home, I rested on the floor. The room felt steady.',
];

const dogDiary: Record<Tone, string> = {
  Attached:
    'I stayed close to Mum today. Being near felt easiest and warm.',
  Calm:
    'The sunlight was soft and my steps were slow. Everything felt steady.',
  Reserved:
    'I moved quietly and watched more than I walked. The day felt gentle.',
};

const ownerDiary: Record<Tone, string> = {
  Attached:
    'We stayed close and unhurried. The rhythm felt like home.',
  Calm:
    'We walked slowly and let the day stay light. That was enough.',
  Reserved:
    'We kept it simple and quiet, ending the day softly.',
};

const toneOrder: Tone[] = ['Attached', 'Calm', 'Reserved'];

const timelineImages = [
  require('../../assets/timeline-1.jpg'),
  require('../../assets/timeline-2.jpg'),
  require('../../assets/timeline-3.jpg'),
  require('../../assets/timeline-4.jpg'),
  require('../../assets/timeline-5.jpg'),
];

const buildEntry = (index: number): Entry => {
  const baseDate = new Date('2026-01-28T09:00:00.000Z');
  const date = new Date(baseDate.getTime() - index * 24 * 60 * 60 * 1000);
  const tone = toneOrder[index % toneOrder.length];
  const title = titles[index % titles.length];
  const preview = previews[index % previews.length];

  const diaries = (['dog', 'owner'] as Perspective[]).map((perspective) => ({
    perspective,
    tone,
    text: perspective === 'dog' ? dogDiary[tone] : ownerDiary[tone],
  }));

  return {
    id: `entry-${index + 1}`,
    date: date.toISOString().split('T')[0],
    title,
    preview,
    media: [
      { id: `media-${index + 1}-1`, source: timelineImages[index] },
    ],
    diaries,
    walkImage: index % 2 === 0 ? walkPlaceholderImage : undefined,
    walkDistanceKm: index % 2 === 0 ? Number((1.2 + index * 0.1).toFixed(1)) : undefined,
    walkDurationMin: index % 2 === 0 ? 16 + index : undefined,
  };
};

export const seedEntries: Entry[] = Array.from({ length: 5 }, (_, index) =>
  buildEntry(index)
);
