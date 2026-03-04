import type { Exercise } from "@/types/exercise";

export const loops: Exercise = {
  slug: "loops",
  title: "Loops & Iteration",
  order: 5,
  difficulty: "easy",
  topic: "Loops",
  description: `Create a function called \`fizzbuzz\` that returns a list of strings for numbers 1 to n.

**Requirements:**
- For multiples of 3: "Fizz"
- For multiples of 5: "Buzz"
- For multiples of both 3 and 5: "FizzBuzz"
- For other numbers: the number as a string
- Use a for loop with \`range()\`
- Add type hints`,
  examples: [
    { input: "fizzbuzz(5)", output: '["1", "2", "Fizz", "4", "Buzz"]' },
    { input: "fizzbuzz(15)[-1]", output: '"FizzBuzz"' },
  ],
  starterCode: `def fizzbuzz(n: int) -> list[str]:
    # Implement FizzBuzz using a for loop
    pass
`,
  solution: `def fizzbuzz(n: int) -> list[str]:
    result: list[str] = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            result.append("FizzBuzz")
        elif i % 3 == 0:
            result.append("Fizz")
        elif i % 5 == 0:
            result.append("Buzz")
        else:
            result.append(str(i))
    return result
`,
  tests: [
    { label: "First 5 numbers", assertion: 'assert fizzbuzz(5) == ["1", "2", "Fizz", "4", "Buzz"]' },
    { label: "FizzBuzz at 15", assertion: 'assert fizzbuzz(15)[-1] == "FizzBuzz"' },
    { label: "Single number", assertion: 'assert fizzbuzz(1) == ["1"]' },
    { label: "Contains Fizz at 3", assertion: 'assert fizzbuzz(3)[2] == "Fizz"' },
    { label: "Length matches n", assertion: "assert len(fizzbuzz(20)) == 20" },
  ],
  hints: [
    "Check multiples of 15 first (both 3 and 5)",
    "Use range(1, n + 1) to iterate from 1 to n inclusive",
    "Convert numbers to strings with str(i)",
  ],
};
