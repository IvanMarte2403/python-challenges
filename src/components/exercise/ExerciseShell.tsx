"use client";

import { useState, useCallback, useEffect } from "react";
import type { Exercise, ExecutionResult } from "@/types/exercise";
import { usePyodide } from "@/hooks/usePyodide";
import { useExerciseProgress } from "@/hooks/useExerciseProgress";
import { Spinner } from "@/components/ui";
import { CodeEditor } from "./CodeEditor";
import { ExerciseDescription } from "./ExerciseDescription";
import { OutputPanel } from "./OutputPanel";
import { ActionBar } from "./ActionBar";
import { ExerciseNav } from "./ExerciseNav";

interface ExerciseShellProps {
  exercise: Exercise;
  prevExercise: Exercise | null;
  nextExercise: Exercise | null;
  totalExercises: number;
}

export function ExerciseShell({
  exercise,
  prevExercise,
  nextExercise,
  totalExercises,
}: ExerciseShellProps) {
  const { isLoading, loadingMessage, isReady, initError, runCode, isRunning } = usePyodide();
  const { markCompleted, saveCode, getSavedCode } = useExerciseProgress();

  const [code, setCode] = useState(exercise.starterCode);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [isSolutionShown, setIsSolutionShown] = useState(false);

  // Load saved code on mount
  useEffect(() => {
    const saved = getSavedCode(exercise.slug);
    if (saved) setCode(saved);
    else setCode(exercise.starterCode);
    setResult(null);
    setIsSolutionShown(false);
  }, [exercise.slug, getSavedCode, exercise.starterCode]);

  // Auto-save code (debounced)
  useEffect(() => {
    if (isSolutionShown) return;
    const timer = setTimeout(() => saveCode(exercise.slug, code), 800);
    return () => clearTimeout(timer);
  }, [code, exercise.slug, saveCode, isSolutionShown]);

  const handleRun = useCallback(async () => {
    try {
      const executionResult = await runCode(code, exercise.tests);
      setResult(executionResult);
      if (executionResult.success) {
        markCompleted(exercise.slug);
      }
    } catch (err) {
      setResult({
        stdout: [],
        stderr: [],
        testResults: [],
        success: false,
        error: err instanceof Error ? err.message : "Unknown error",
        executionTimeMs: 0,
      });
    }
  }, [code, exercise.tests, exercise.slug, runCode, markCompleted]);

  const handleShowSolution = useCallback(() => {
    if (isSolutionShown) {
      const saved = getSavedCode(exercise.slug);
      setCode(saved || exercise.starterCode);
      setIsSolutionShown(false);
    } else {
      setCode(exercise.solution);
      setIsSolutionShown(true);
    }
  }, [isSolutionShown, exercise, getSavedCode]);

  const handleReset = useCallback(() => {
    setCode(exercise.starterCode);
    setResult(null);
    setIsSolutionShown(false);
    saveCode(exercise.slug, exercise.starterCode);
  }, [exercise, saveCode]);

  // Keyboard shortcut: Ctrl+Enter to run
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        if (isReady && !isRunning) handleRun();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isReady, isRunning, handleRun]);

  // Pyodide loading overlay
  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <Spinner size="lg" className="text-accent" />
        <p className="text-sm text-text-secondary animate-pulse-soft">{loadingMessage}</p>
        <p className="text-xs text-text-tertiary">This may take a few seconds on first load</p>
      </div>
    );
  }

  if (initError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <div className="text-3xl">&#x26A0;&#xFE0F;</div>
        <p className="text-sm font-medium text-error">Failed to load Python runtime</p>
        <p className="max-w-md text-center text-xs text-text-tertiary">{initError}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 animate-fade-in">
      <ExerciseNav
        prev={prevExercise}
        next={nextExercise}
        current={exercise.order}
        total={totalExercises}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Left: Description */}
        <div className="rounded-xl border border-border bg-bg-secondary p-4 lg:p-6">
          <ExerciseDescription exercise={exercise} />
        </div>

        {/* Right: Editor */}
        <div className="flex flex-col gap-3">
          <CodeEditor
            value={code}
            onChange={setCode}
            readOnly={isRunning}
          />

          <ActionBar
            onRun={handleRun}
            onShowSolution={handleShowSolution}
            onReset={handleReset}
            isRunning={isRunning}
            isPyodideReady={isReady}
            isSolutionShown={isSolutionShown}
          />

          <p className="text-[10px] text-text-tertiary">
            Tip: Press <kbd className="rounded bg-bg-tertiary px-1 py-0.5 text-text-secondary">Ctrl</kbd> + <kbd className="rounded bg-bg-tertiary px-1 py-0.5 text-text-secondary">Enter</kbd> to run
          </p>
        </div>
      </div>

      <OutputPanel result={result} isRunning={isRunning} />
    </div>
  );
}
