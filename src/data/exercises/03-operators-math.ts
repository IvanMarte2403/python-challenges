import type { Exercise } from "@/types/exercise";

export const operatorsMath: Exercise = {
  slug: "operators-math",
  title: "Operators & Math",
  order: 3,
  difficulty: "beginner",
  topic: "Operators",
  description: `Create a function called \`calculate_stats\` that takes a list of numbers and returns a dictionary with basic statistics.

**Requirements:**
- Calculate: sum, average (rounded to 2 decimals), minimum, and maximum
- Use built-in functions: \`sum()\`, \`min()\`, \`max()\`, \`len()\`, \`round()\`
- Return a dict with keys: "sum", "avg", "min", "max"
- Add type hints using modern Python syntax`,
  examples: [
    { input: "calculate_stats([10, 20, 30])", output: '{"sum": 60, "avg": 20.0, "min": 10, "max": 30}' },
    { input: "calculate_stats([1, 2, 3, 4, 5])", output: '{"sum": 15, "avg": 3.0, "min": 1, "max": 5}' },
  ],
  starterCode: `def calculate_stats(numbers: list[int]) -> dict[str, float]:
    # Calculate and return statistics
    pass
`,
  solution: `def calculate_stats(numbers: list[int]) -> dict[str, float]:
    return {
        "sum": sum(numbers),
        "avg": round(sum(numbers) / len(numbers), 2),
        "min": min(numbers),
        "max": max(numbers),
    }
`,
  tests: [
    { label: "Basic stats", assertion: 'assert calculate_stats([10, 20, 30]) == {"sum": 60, "avg": 20.0, "min": 10, "max": 30}' },
    { label: "Sequential numbers", assertion: 'assert calculate_stats([1, 2, 3, 4, 5]) == {"sum": 15, "avg": 3.0, "min": 1, "max": 5}' },
    { label: "Single number", assertion: 'assert calculate_stats([42]) == {"sum": 42, "avg": 42.0, "min": 42, "max": 42}' },
    { label: "Negative numbers", assertion: 'assert calculate_stats([-5, 0, 5]) == {"sum": 0, "avg": 0.0, "min": -5, "max": 5}' },
  ],
  hints: [
    "Use sum(numbers) / len(numbers) for the average",
    "round(value, 2) rounds to 2 decimal places",
    "Modern Python uses list[int] instead of List[int]",
  ],
};
