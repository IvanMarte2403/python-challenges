import type { Exercise } from "@/types/exercise";

export const conditionals: Exercise = {
  slug: "conditionals",
  title: "Conditionals & Match/Case",
  order: 4,
  difficulty: "easy",
  topic: "Conditionals",
  description: `Create a function called \`classify_grade\` that converts a numeric score to a letter grade.

**Requirements:**
- Use **match/case** with guard clauses (Python 3.10+)
- Score ranges: 90-100 → "A", 80-89 → "B", 70-79 → "C", 60-69 → "D", below 60 → "F"
- Return "Invalid" for scores below 0 or above 100
- Add type hints`,
  examples: [
    { input: "classify_grade(95)", output: '"A"' },
    { input: "classify_grade(73)", output: '"C"' },
    { input: "classify_grade(45)", output: '"F"' },
  ],
  starterCode: `def classify_grade(score: int) -> str:
    # Use match/case to classify the grade
    pass
`,
  solution: `def classify_grade(score: int) -> str:
    match score:
        case s if s < 0 or s > 100:
            return "Invalid"
        case s if s >= 90:
            return "A"
        case s if s >= 80:
            return "B"
        case s if s >= 70:
            return "C"
        case s if s >= 60:
            return "D"
        case _:
            return "F"
`,
  tests: [
    { label: "Score 95 -> A", assertion: 'assert classify_grade(95) == "A"' },
    { label: "Score 85 -> B", assertion: 'assert classify_grade(85) == "B"' },
    { label: "Score 73 -> C", assertion: 'assert classify_grade(73) == "C"' },
    { label: "Score 65 -> D", assertion: 'assert classify_grade(65) == "D"' },
    { label: "Score 45 -> F", assertion: 'assert classify_grade(45) == "F"' },
    { label: "Score 101 -> Invalid", assertion: 'assert classify_grade(101) == "Invalid"' },
  ],
  hints: [
    "match/case syntax: match score: case s if s >= 90: return 'A'",
    "Use guard clauses with 'if' after the pattern",
    "The wildcard pattern _ matches anything (default case)",
  ],
};
