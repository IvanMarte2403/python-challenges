import type { Exercise } from "@/types/exercise";

export const listComprehensions: Exercise = {
  slug: "list-comprehensions",
  title: "List Comprehensions",
  order: 7,
  difficulty: "medium",
  topic: "Comprehensions",
  description: `Create a function called \`transform_data\` that processes a list of dictionaries.

**Requirements:**
- Filter: only include items where \`"active"\` is \`True\`
- Transform: extract the \`"name"\` field and convert to uppercase
- Use a **single list comprehension** (no for loops)
- Add type hints using modern Python syntax`,
  examples: [
    {
      input: 'transform_data([{"name": "alice", "active": True}, {"name": "bob", "active": False}])',
      output: '["ALICE"]',
    },
  ],
  starterCode: `def transform_data(items: list[dict[str, object]]) -> list[str]:
    # Use a list comprehension to filter and transform
    pass
`,
  solution: `def transform_data(items: list[dict[str, object]]) -> list[str]:
    return [item["name"].upper() for item in items if item.get("active")]
`,
  tests: [
    {
      label: "Filter inactive",
      assertion:
        'assert transform_data([{"name": "alice", "active": True}, {"name": "bob", "active": False}]) == ["ALICE"]',
    },
    {
      label: "All active",
      assertion:
        'assert transform_data([{"name": "x", "active": True}, {"name": "y", "active": True}]) == ["X", "Y"]',
    },
    { label: "Empty list", assertion: "assert transform_data([]) == []" },
    {
      label: "All inactive",
      assertion:
        'assert transform_data([{"name": "a", "active": False}]) == []',
    },
  ],
  hints: [
    "List comprehension with filter: [expr for x in list if condition]",
    'Use item["name"].upper() for transformation',
    'Use item.get("active") to safely check the value',
  ],
};
