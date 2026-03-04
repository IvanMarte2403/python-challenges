import type { Exercise } from "@/types/exercise";

export const stringOperations: Exercise = {
  slug: "string-operations",
  title: "String Operations & F-Strings",
  order: 2,
  difficulty: "beginner",
  topic: "Strings",
  description: `Create a function called \`format_name\` that formats a person's full name with title.

**Requirements:**
- Capitalize the first and last name properly (title case)
- The title should be uppercase
- Use f-strings for formatting
- Return format: \`"TITLE. Firstname Lastname"\`
- Add type hints`,
  examples: [
    { input: 'format_name("john", "doe", "mr")', output: '"MR. John Doe"' },
    { input: 'format_name("jane", "SMITH", "dr")', output: '"DR. Jane Smith"' },
  ],
  starterCode: `def format_name(first: str, last: str, title: str) -> str:
    # Format the name with proper casing
    pass
`,
  solution: `def format_name(first: str, last: str, title: str) -> str:
    return f"{title.upper()}. {first.title()} {last.title()}"
`,
  tests: [
    { label: "Basic formatting", assertion: 'assert format_name("john", "doe", "mr") == "MR. John Doe"' },
    { label: "Mixed case input", assertion: 'assert format_name("jane", "SMITH", "dr") == "DR. Jane Smith"' },
    { label: "Already correct case", assertion: 'assert format_name("Alice", "Wonder", "Ms") == "MS. Alice Wonder"' },
    { label: "Has return type hint", assertion: "assert format_name.__annotations__.get('return') == str" },
  ],
  hints: [
    "Use .upper() to convert to uppercase",
    "Use .title() to capitalize first letter of each word",
    'f-string example: f"{var.upper()}. {var2.title()}"',
  ],
};
