import Link from "next/link";
import { exercises } from "@/data/exercises";
import { Badge } from "@/components/ui";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 lg:py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-text-primary lg:text-4xl">
          Python Fundamentals
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          Level 1 &middot; 10 exercises &middot; Interview Prep
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {exercises.map((exercise) => (
          <Link
            key={exercise.slug}
            href={`/exercise/${exercise.slug}`}
            className="group relative flex flex-col gap-2 rounded-xl border border-border bg-bg-secondary p-4 transition-all duration-200 hover:border-accent/40 hover:bg-bg-hover hover:shadow-lg hover:shadow-accent-glow"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-bg-tertiary text-xs font-bold text-text-secondary">
                {exercise.order}
              </span>
              <Badge variant={exercise.difficulty}>{exercise.difficulty}</Badge>
            </div>

            <h2 className="text-sm font-semibold text-text-primary transition-colors group-hover:text-accent">
              {exercise.title}
            </h2>

            <p className="line-clamp-2 text-xs text-text-tertiary">
              {exercise.topic}
            </p>

            <svg
              className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
