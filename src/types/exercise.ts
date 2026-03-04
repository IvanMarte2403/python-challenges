export type Difficulty = "beginner" | "easy" | "medium";

export interface ExerciseExample {
  input: string;
  output: string;
}

export interface TestCase {
  label: string;
  assertion: string;
}

export interface Exercise {
  slug: string;
  title: string;
  order: number;
  difficulty: Difficulty;
  topic: string;
  description: string;
  examples: ExerciseExample[];
  starterCode: string;
  solution: string;
  tests: TestCase[];
  hints?: string[];
}

export interface TestResult {
  label: string;
  passed: boolean;
  error?: string;
}

export interface ExecutionResult {
  stdout: string[];
  stderr: string[];
  testResults: TestResult[];
  success: boolean;
  error?: string;
  executionTimeMs: number;
}

export type WorkerRequest =
  | { type: "init" }
  | { type: "run"; code: string; tests: TestCase[] }
  | { type: "run-only"; code: string };

export type WorkerResponse =
  | { type: "init-complete" }
  | { type: "init-progress"; message: string }
  | { type: "init-error"; error: string }
  | { type: "execution-result"; result: ExecutionResult };

export interface ExerciseProgress {
  completed: Record<string, boolean>;
  savedCode: Record<string, string>;
}
