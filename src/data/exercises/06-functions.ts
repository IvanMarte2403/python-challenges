import type { Exercise } from "@/types/exercise";

export const functions: Exercise = {
  slug: "functions",
  title: "Functions & Arguments",
  order: 6,
  difficulty: "easy",
  topic: "Functions",
  description: `Create a function called \`make_greeting\` that generates customized greeting messages.

**Requirements:**
- Accept any number of names using \`*args\`
- Accept optional keyword arguments: \`greeting\` (default "Hello") and \`punctuation\` (default "!")
- Return a list of formatted greeting strings
- If no names given, return an empty list
- Add type hints`,
  examples: [
    { input: 'make_greeting("Alice", "Bob")', output: '["Hello, Alice!", "Hello, Bob!"]' },
    { input: 'make_greeting("Eve", greeting="Hi", punctuation=".")', output: '["Hi, Eve."]' },
  ],
  starterCode: `def make_greeting(*names, greeting="Hello", punctuation="!"):
    # Generate greeting messages for each name
    pass
`,
  solution: `def make_greeting(*names: str, greeting: str = "Hello", punctuation: str = "!") -> list[str]:
    return [f"{greeting}, {name}{punctuation}" for name in names]
`,
  tests: [
    { label: "Multiple names", assertion: 'assert make_greeting("Alice", "Bob") == ["Hello, Alice!", "Hello, Bob!"]' },
    { label: "Custom greeting", assertion: 'assert make_greeting("Eve", greeting="Hi", punctuation=".") == ["Hi, Eve."]' },
    { label: "No names", assertion: "assert make_greeting() == []" },
    { label: "Single name default", assertion: 'assert make_greeting("World") == ["Hello, World!"]' },
  ],
  hints: [
    "*names collects positional args into a tuple",
    "Use keyword arguments with defaults: greeting='Hello'",
    "A list comprehension works great here",
  ],
};
