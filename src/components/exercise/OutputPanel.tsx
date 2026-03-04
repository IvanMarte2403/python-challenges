"use client";

import { useState } from "react";
import { clsx } from "clsx";
import type { ExecutionResult } from "@/types/exercise";

interface OutputPanelProps {
  result: ExecutionResult | null;
  isRunning: boolean;
}

export function OutputPanel({ result, isRunning }: OutputPanelProps) {
  const [activeTab, setActiveTab] = useState<"output" | "tests">("output");

  const hasTests = result && result.testResults.length > 0;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-bg-secondary">
      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab("output")}
          className={clsx(
            "px-4 py-2 text-xs font-medium transition-colors cursor-pointer",
            activeTab === "output"
              ? "border-b-2 border-accent text-accent"
              : "text-text-tertiary hover:text-text-secondary"
          )}
        >
          Output
        </button>
        <button
          onClick={() => setActiveTab("tests")}
          className={clsx(
            "px-4 py-2 text-xs font-medium transition-colors cursor-pointer",
            activeTab === "tests"
              ? "border-b-2 border-accent text-accent"
              : "text-text-tertiary hover:text-text-secondary"
          )}
        >
          Tests
          {hasTests && (
            <span
              className={clsx(
                "ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold",
                result.success
                  ? "bg-success/20 text-success"
                  : "bg-error/20 text-error"
              )}
            >
              {result.testResults.filter((t) => t.passed).length}/{result.testResults.length}
            </span>
          )}
        </button>
      </div>

      {/* Content */}
      <div
        className="max-h-48 min-h-[6rem] overflow-y-auto p-3 font-mono text-xs lg:max-h-64"
        role="log"
        aria-live="polite"
      >
        {isRunning && (
          <div className="flex items-center gap-2 text-text-tertiary animate-pulse-soft">
            <span className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse" />
            Running...
          </div>
        )}

        {!isRunning && !result && (
          <p className="text-text-tertiary">
            Run your code to see output here.
          </p>
        )}

        {!isRunning && result && activeTab === "output" && (
          <div className="flex flex-col gap-0.5">
            {result.error && (
              <pre className="whitespace-pre-wrap text-error">{result.error}</pre>
            )}
            {result.stdout.map((line, i) => (
              <pre key={i} className="whitespace-pre-wrap text-text-primary">
                {line}
              </pre>
            ))}
            {result.stderr.map((line, i) => (
              <pre key={i} className="whitespace-pre-wrap text-error">
                {line}
              </pre>
            ))}
            {!result.error && result.stdout.length === 0 && result.stderr.length === 0 && (
              <p className="text-text-tertiary italic">No output</p>
            )}
            {result.executionTimeMs > 0 && (
              <p className="mt-2 text-text-tertiary">
                Executed in {result.executionTimeMs}ms
              </p>
            )}
          </div>
        )}

        {!isRunning && result && activeTab === "tests" && (
          <div className="flex flex-col gap-1.5">
            {result.testResults.length === 0 ? (
              <p className="text-text-tertiary">No tests to display. Click "Run Code" to run tests.</p>
            ) : (
              result.testResults.map((test, i) => (
                <div
                  key={i}
                  className={clsx(
                    "flex items-start gap-2 rounded-lg p-2 animate-fade-in",
                    test.passed ? "bg-success/5" : "bg-error/5"
                  )}
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <span className={test.passed ? "text-success" : "text-error"}>
                    {test.passed ? "\u2713" : "\u2717"}
                  </span>
                  <div className="flex-1">
                    <span className="text-text-primary">{test.label}</span>
                    {test.error && (
                      <p className="mt-0.5 text-error/80">{test.error}</p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
