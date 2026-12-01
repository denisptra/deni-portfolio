import type { StoryMood } from '@/types';

export type StoryMoodFilter = 'All' | StoryMood;

export const STORY_MOOD_LABELS: Record<StoryMood, string> = {
  Ngoding: 'Coding',
  Magang: 'Internship',
  Desain: 'Design',
  Kehidupan: 'Life',
  Random: 'Random',
};

export const STORY_MOOD_FILTERS: Array<{ value: StoryMoodFilter; label: string }> = [
  { value: 'All', label: 'All' },
  { value: 'Ngoding', label: 'Coding' },
  { value: 'Magang', label: 'Internship' },
  { value: 'Desain', label: 'Design' },
  { value: 'Kehidupan', label: 'Life' },
  { value: 'Random', label: 'Random' },
];

export function getStoryMoodLabel(mood: StoryMood | 'All'): string {
  if (mood === 'All') return 'All';
  return STORY_MOOD_LABELS[mood] ?? mood;
}

export function formatStoryReadTime(readTime: string): string {
  return readTime.replace(/\bmnt baca\b/i, 'min read');
}
