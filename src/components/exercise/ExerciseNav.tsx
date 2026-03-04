import Link from "next/link";
import type { Exercise } from "@/types/exercise";

interface ExerciseNavProps {
  prev: Exercise | null;
  next: Exercise | null;
  current: number;
  total: number;
}

export function ExerciseNav({ prev, next, current, total }: ExerciseNavProps) {
  return (
    <div className="flex items-center justify-between">
      {prev ? (
        <Link
          href={`/exercise/${prev.slug}`}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-bg-hover hover:text-text-primary"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Prev
        </Link>
      ) : (
        <div />
      )}

      <span className="text-xs font-medium text-text-tertiary">
        {current} / {total}
      </span>

      {next ? (
        <Link
          href={`/exercise/${next.slug}`}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-bg-hover hover:text-text-primary"
        >
          Next
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
}
