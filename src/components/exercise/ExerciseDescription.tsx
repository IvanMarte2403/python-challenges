"use client";

import { useState } from "react";
import { Badge } from "@/components/ui";
import type { Exercise } from "@/types/exercise";

interface ExerciseDescriptionProps {
  exercise: Exercise;
}

export function ExerciseDescription({ exercise }: ExerciseDescriptionProps) {
  const [showHints, setShowHints] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Badge variant={exercise.difficulty}>{exercise.difficulty}</Badge>
        <span className="text-xs text-text-tertiary">{exercise.topic}</span>
      </div>

      <h1 className="text-xl font-bold text-text-primary lg:text-2xl">
        {exercise.title}
      </h1>

      <div className="whitespace-pre-line text-sm leading-relaxed text-text-secondary">
        {exercise.description}
      </div>

      {exercise.examples.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold text-text-primary">Examples</h3>
          {exercise.examples.map((example, i) => (
            <div
              key={i}
              className="rounded-lg bg-bg-tertiary p-3 font-mono text-xs"
            >
              <div className="text-text-secondary">
                <span className="text-text-tertiary">Input: </span>
                {example.input}
              </div>
              <div className="mt-1 text-success">
                <span className="text-text-tertiary">Output: </span>
                {example.output}
              </div>
            </div>
          ))}
        </div>
      )}

      {exercise.hints && exercise.hints.length > 0 && (
        <div>
          <button
            onClick={() => setShowHints(!showHints)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-hover cursor-pointer"
          >
            <svg
              className={`h-3.5 w-3.5 transition-transform ${showHints ? "rotate-90" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            {showHints ? "Hide hints" : "Show hints"}
          </button>
          {showHints && (
            <ul className="mt-2 flex flex-col gap-1.5 text-xs text-text-secondary animate-fade-in">
              {exercise.hints.map((hint, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-accent">&#x2022;</span>
                  <span className="font-mono">{hint}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
