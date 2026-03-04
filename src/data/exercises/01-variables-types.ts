import type { Exercise } from "@/types/exercise";

export const variablesTypes: Exercise = {
  slug: "variables-types",
  title: "Variables & Type Hints",
  order: 1,
  difficulty: "beginner",
  topic: "Variables",
  description: `Create a function called \`create_profile\` that takes a person's name (string), age (integer), and height in meters (float) and returns a formatted string.

**Requirements:**
- Add proper type hints to all parameters and the return type
- Use an f-string to format the output
- Return format: \`"Name is Age years old and Heightm tall"\``,
  examples: [
    { input: 'create_profile("Alice", 30, 1.65)', output: '"Alice is 30 years old and 1.65m tall"' },
    { input: 'create_profile("Bob", 25, 1.80)', output: '"Bob is 25 years old and 1.8m tall"' },
  ],
  starterCode: `def create_profile(name, age, height):
    # Add type hints and implement the function
    pass
`,
  solution: `def create_profile(name: str, age: int, height: float) -> str:
    return f"{name} is {age} years old and {height}m tall"
`,
  tests: [
    { label: "Basic profile", assertion: 'assert create_profile("Alice", 30, 1.65) == "Alice is 30 years old and 1.65m tall"' },
    { label: "Different values", assertion: 'assert create_profile("Bob", 25, 1.80) == "Bob is 25 years old and 1.8m tall"' },
    { label: "Has type hint for name", assertion: "assert create_profile.__annotations__.get('name') == str" },
    { label: "Has return type hint", assertion: "assert create_profile.__annotations__.get('return') == str" },
  ],
  hints: [
    "Type hints go after the parameter name: name: str",
    "Return type uses -> arrow: def func() -> str:",
    'Use f-strings: f"{variable} text"',
  ],
};
