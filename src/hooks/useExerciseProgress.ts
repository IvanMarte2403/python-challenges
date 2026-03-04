"use client";

import { useState, useCallback, useEffect } from "react";
import type { ExerciseProgress } from "@/types/exercise";

const STORAGE_KEY = "pychallenge-progress";

function getStoredProgress(): ExerciseProgress {
  if (typeof window === "undefined") return { completed: {}, savedCode: {} };
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return { completed: {}, savedCode: {} };
}

function saveProgress(progress: ExerciseProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {}
}

export function useExerciseProgress() {
  const [progress, setProgress] = useState<ExerciseProgress>({ completed: {}, savedCode: {} });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(getStoredProgress());
    setHydrated(true);
  }, []);

  const isCompleted = useCallback(
    (slug: string) => hydrated && !!progress.completed[slug],
    [progress, hydrated]
  );

  const markCompleted = useCallback((slug: string) => {
    setProgress((prev) => {
      const next = { ...prev, completed: { ...prev.completed, [slug]: true } };
      saveProgress(next);
      return next;
    });
  }, []);

  const saveCode = useCallback((slug: string, code: string) => {
    setProgress((prev) => {
      const next = { ...prev, savedCode: { ...prev.savedCode, [slug]: code } };
      saveProgress(next);
      return next;
    });
  }, []);

  const getSavedCode = useCallback(
    (slug: string): string | null => {
      if (!hydrated) return null;
      return progress.savedCode[slug] ?? null;
    },
    [progress, hydrated]
  );

  const completedCount = hydrated ? Object.keys(progress.completed).filter((k) => progress.completed[k]).length : 0;

  return { isCompleted, markCompleted, saveCode, getSavedCode, completedCount, hydrated };
}
