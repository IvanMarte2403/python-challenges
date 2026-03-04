"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type { TestCase, ExecutionResult, WorkerResponse } from "@/types/exercise";

export function usePyodide() {
  const workerRef = useRef<Worker | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingMessage, setLoadingMessage] = useState("Initializing Python...");
  const [isReady, setIsReady] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const worker = new Worker("/workers/pyodide.worker.js");
    workerRef.current = worker;

    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const data = event.data;
      switch (data.type) {
        case "init-progress":
          setLoadingMessage(data.message);
          break;
        case "init-complete":
          setIsLoading(false);
          setIsReady(true);
          break;
        case "init-error":
          setIsLoading(false);
          setInitError(data.error);
          break;
      }
    };

    worker.postMessage({ type: "init" });

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const runCode = useCallback(
    (code: string, tests: TestCase[]): Promise<ExecutionResult> => {
      return new Promise((resolve, reject) => {
        if (!workerRef.current || !isReady) {
          reject(new Error("Python runtime not ready"));
          return;
        }
        setIsRunning(true);

        const handler = (event: MessageEvent<WorkerResponse>) => {
          if (event.data.type === "execution-result") {
            workerRef.current?.removeEventListener("message", handler);
            setIsRunning(false);
            resolve(event.data.result);
          }
        };

        workerRef.current.addEventListener("message", handler);
        workerRef.current.postMessage({ type: "run", code, tests });
      });
    },
    [isReady]
  );

  const runCodeOnly = useCallback(
    (code: string): Promise<ExecutionResult> => {
      return new Promise((resolve, reject) => {
        if (!workerRef.current || !isReady) {
          reject(new Error("Python runtime not ready"));
          return;
        }
        setIsRunning(true);

        const handler = (event: MessageEvent<WorkerResponse>) => {
          if (event.data.type === "execution-result") {
            workerRef.current?.removeEventListener("message", handler);
            setIsRunning(false);
            resolve(event.data.result);
          }
        };

        workerRef.current.addEventListener("message", handler);
        workerRef.current.postMessage({ type: "run-only", code });
      });
    },
    [isReady]
  );

  return { isLoading, loadingMessage, isReady, initError, runCode, runCodeOnly, isRunning };
}
