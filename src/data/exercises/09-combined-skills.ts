import type { Exercise } from "@/types/exercise";

export const combinedSkills: Exercise = {
  slug: "combined-skills",
  title: "Word Frequency Counter",
  order: 9,
  difficulty: "medium",
  topic: "Combined",
  description: `Create a function called \`word_frequency\` that counts word occurrences in a text.

**Requirements:**
- Convert text to lowercase before counting
- Remove punctuation (.,!?;:) from words
- Return a dictionary of word \u2192 count, sorted by count (descending)
- If counts are equal, sort alphabetically
- Use type hints`,
  examples: [
    { input: 'word_frequency("hello world hello")', output: '{"hello": 2, "world": 1}' },
    { input: 'word_frequency("The cat and the dog")', output: '{"the": 2, "and": 1, "cat": 1, "dog": 1}' },
  ],
  starterCode: `def word_frequency(text: str) -> dict[str, int]:
    # Count word frequencies and return sorted dict
    pass
`,
  solution: `def word_frequency(text: str) -> dict[str, int]:
    clean = text.lower()
    for char in ".,!?;:":
        clean = clean.replace(char, "")
    words = clean.split()
    counts: dict[str, int] = {}
    for word in words:
        counts[word] = counts.get(word, 0) + 1
    return dict(sorted(counts.items(), key=lambda x: (-x[1], x[0])))
`,
  tests: [
    { label: "Basic counting", assertion: 'assert word_frequency("hello world hello") == {"hello": 2, "world": 1}' },
    { label: "Case insensitive", assertion: 'assert word_frequency("The cat and the dog") == {"the": 2, "and": 1, "cat": 1, "dog": 1}' },
    { label: "Removes punctuation", assertion: 'assert word_frequency("hello, world! hello.") == {"hello": 2, "world": 1}' },
    { label: "Empty string", assertion: 'assert word_frequency("") == {}' },
  ],
  hints: [
    "Use str.lower() and str.replace() to clean text",
    "dict.get(key, 0) returns 0 if key doesn't exist",
    "sorted() with key=lambda x: (-x[1], x[0]) sorts by count desc, then alphabetically",
  ],
};
