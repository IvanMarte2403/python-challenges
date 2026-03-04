"use client";

import Link from "next/link";
import { ProgressBar } from "../ui/ProgressBar";
import { useExerciseProgress } from "@/hooks/useExerciseProgress";

const TOTAL_EXERCISES = 10;

export function Header() {
  const { completedCount } = useExerciseProgress();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg-primary/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold text-text-primary transition-colors hover:text-accent"
        >
          <span className="text-xl">&#x1F40D;</span>
          <span>PyChallenge</span>
        </Link>

        <div className="flex items-center gap-4">
          <span className="hidden text-xs text-text-tertiary sm:inline">
            Level 1 &middot; Fundamentals
          </span>
          <ProgressBar current={completedCount} total={TOTAL_EXERCISES} />
        </div>
      </div>
    </header>
  );
}
