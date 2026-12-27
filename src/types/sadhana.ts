export type SadhanaCategory =
  | "All"
  | "Foundation"
  | "Bhairava Path"
  | "Kali Upasana"
  | "Dasha Mahavidya"
  | "Shiva, Vishnu & Hanuman";

export interface RitualStep {
  id: string;
  order: number;
  title: string;
  sanskritTitle?: string;
  durationMinutes: number;
  summary: string;
  mantra?: string;
  mantraMeaning?: string;
  mudraOrPosture?: string;
  beginnerTip: string;
  /** Full natural-language voice instruction spoken aloud to beginners */
  voiceScript: string;
  isJapaStep?: boolean;
  defaultMalas?: number;
}

export interface DayPhase {
  label: string;
  startRatio: number; // 0..1
  endRatio: number; // 0..1
  focus: string;
  guidance: string;
  recommendedMalas: number;
}

export interface SadhanaTrack {
  id: string;
  slug: string;
  title: string;
  sanskritName: string;
  subtitle: string;
  category: Exclude<SadhanaCategory, "All">;
  level: "Beginner" | "Dedicated" | "Advanced Track";
  imagePath: string;
  imageAlt: string;
  defaultDays: number;
  dayPresets: number[];
  dailyMinutes: number;
  bestTime: string;
  direction: string;
  deityFocus: string;
  sourceReference: string;
  overview: string;
  preparationItems: string[];
  essentialGuidelines: string[];
  steps: RitualStep[];
  phases: DayPhase[];
}

export interface DayLogEntry {
  completedStepIds: string[];
  japaBeads: number;
  completedMalas: number;
  note: string;
  completed: boolean;
  completedAt?: string;
}

export interface TrackProgress {
  sadhanaId: string;
  targetDays: number;
  startDate: string; // YYYY-MM-DD
  activeDay: number; // 1..targetDays
  days: Record<number, DayLogEntry>;
}

export interface VoiceSettings {
  voiceId: "Kore" | "Charon" | "Zephyr";
  playbackRate: number;
  autoAdvance: boolean;
  bellBetweenSteps: boolean;
  ambientDrone: boolean;
}

export interface AppProgressState {
  activeSadhanaId: string;
  tracks: Record<string, TrackProgress>;
  voiceSettings: VoiceSettings;
}
