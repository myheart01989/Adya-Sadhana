import { AppProgressState, DayLogEntry, TrackProgress, VoiceSettings } from "../types/sadhana";
import { SADHANA_TRACKS, getSadhanaById } from "../data/sadhanaData";

const STORAGE_KEY = "adya_sadhana_progress_v1";

export const DEFAULT_VOICE_SETTINGS: VoiceSettings = {
  voiceId: "Kore",
  playbackRate: 0.95,
  autoAdvance: false,
  bellBetweenSteps: true,
  ambientDrone: false,
};

export function createEmptyDayLog(): DayLogEntry {
  return {
    completedStepIds: [],
    japaBeads: 0,
    completedMalas: 0,
    note: "",
    completed: false,
  };
}

export function getTodayIsoDate(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function createDefaultTrackProgress(sadhanaId: string): TrackProgress {
  const track = getSadhanaById(sadhanaId);
  return {
    sadhanaId: track.id,
    targetDays: track.defaultDays,
    startDate: getTodayIsoDate(),
    activeDay: 1,
    days: {},
  };
}

export function createDefaultState(): AppProgressState {
  const tracks: Record<string, TrackProgress> = {};
  SADHANA_TRACKS.forEach((track) => {
    tracks[track.id] = createDefaultTrackProgress(track.id);
  });
  return {
    activeSadhanaId: SADHANA_TRACKS[0].id,
    tracks,
    voiceSettings: DEFAULT_VOICE_SETTINGS,
  };
}

export function loadProgressState(): AppProgressState {
  if (typeof window === "undefined") return createDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppProgressState>;
    const defaults = createDefaultState();
    const mergedTracks: Record<string, TrackProgress> = { ...defaults.tracks };
    if (parsed.tracks && typeof parsed.tracks === "object") {
      Object.keys(parsed.tracks).forEach((key) => {
        if (defaults.tracks[key] && parsed.tracks?.[key]) {
          mergedTracks[key] = {
            ...defaults.tracks[key],
            ...parsed.tracks[key],
            days: parsed.tracks[key].days || {},
          };
        }
      });
    }
    return {
      activeSadhanaId:
        parsed.activeSadhanaId && mergedTracks[parsed.activeSadhanaId]
          ? parsed.activeSadhanaId
          : defaults.activeSadhanaId,
      tracks: mergedTracks,
      voiceSettings: {
        ...DEFAULT_VOICE_SETTINGS,
        ...(parsed.voiceSettings || {}),
      },
    };
  } catch {
    return createDefaultState();
  }
}

export function saveProgressState(state: AppProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function getDayLog(trackProgress: TrackProgress, day: number): DayLogEntry {
  return trackProgress.days[day] || createEmptyDayLog();
}

export function computeTrackStats(trackProgress: TrackProgress) {
  let completedDays = 0;
  let totalMalas = 0;
  let totalBeads = 0;
  let currentStreak = 0;
  let maxStreak = 0;
  let running = 0;

  for (let d = 1; d <= trackProgress.targetDays; d++) {
    const log = trackProgress.days[d];
    if (log) {
      totalMalas += log.completedMalas || 0;
      totalBeads += (log.completedMalas || 0) * 108 + (log.japaBeads || 0);
      if (log.completed) {
        completedDays += 1;
        running += 1;
        if (running > maxStreak) maxStreak = running;
      } else {
        running = 0;
      }
    } else {
      running = 0;
    }
  }

  // Current streak ending at activeDay (or last completed day before activeDay)
  let probe = trackProgress.activeDay;
  if (!trackProgress.days[probe]?.completed && probe > 1 && trackProgress.days[probe - 1]?.completed) {
    probe -= 1;
  }
  while (probe >= 1 && trackProgress.days[probe]?.completed) {
    currentStreak += 1;
    probe -= 1;
  }

  const pct =
    trackProgress.targetDays > 0
      ? Math.round((completedDays / trackProgress.targetDays) * 100)
      : 0;

  return {
    completedDays,
    totalMalas,
    totalBeads,
    currentStreak,
    maxStreak,
    percentComplete: pct,
  };
}

export function computeGlobalStats(state: AppProgressState) {
  let totalCompletedDays = 0;
  let totalMantras = 0;
  let totalMalas = 0;
  let activeTracks = 0;
  let bestStreak = 0;

  Object.values(state.tracks).forEach((tp) => {
    const s = computeTrackStats(tp);
    totalCompletedDays += s.completedDays;
    totalMantras += s.totalBeads;
    totalMalas += s.totalMalas;
    if (s.completedDays > 0 || Object.keys(tp.days).length > 0) {
      activeTracks += 1;
    }
    if (s.maxStreak > bestStreak) {
      bestStreak = s.maxStreak;
    }
  });

  return {
    totalCompletedDays,
    totalMantras,
    totalMalas,
    activeTracks,
    bestStreak,
  };
}
