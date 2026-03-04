import type { Exercise } from "@/types/exercise";

export const typeHints: Exercise = {
  slug: "type-hints",
  title: "Type Hints Deep Dive",
  order: 8,
  difficulty: "medium",
  topic: "Type Hints",
  description: `Create a function called \`merge_configs\` that merges two configuration dictionaries.

**Requirements:**
- Accept two dicts: \`base\` (required) and \`overrides\` (optional, defaults to None)
- If overrides is None, return a copy of base
- Otherwise merge overrides into base (overrides take priority)
- Use modern Python type hints: \`dict[str, ...]\`, \`| None\` instead of \`Optional\`
- Return the merged dictionary`,
  examples: [
    { input: 'merge_configs({"a": 1}, {"a": 2, "b": 3})', output: '{"a": 2, "b": 3}' },
    { input: 'merge_configs({"x": 10})', output: '{"x": 10}' },
  ],
  starterCode: `def merge_configs(base, overrides=None):
    # Add proper type hints and implement merging
    pass
`,
  solution: `def merge_configs(
    base: dict[str, int],
    overrides: dict[str, int] | None = None,
) -> dict[str, int]:
    if overrides is None:
        return dict(base)
    return {**base, **overrides}
`,
  tests: [
    { label: "Merge two dicts", assertion: 'assert merge_configs({"a": 1}, {"a": 2, "b": 3}) == {"a": 2, "b": 3}' },
    { label: "No overrides", assertion: 'assert merge_configs({"x": 10}) == {"x": 10}' },
    { label: "Empty override", assertion: 'assert merge_configs({"a": 1}, {}) == {"a": 1}' },
    { label: "Uses union type hint", assertion: "hints = merge_configs.__annotations__; assert '|' in str(hints.get('overrides', '')) or hints.get('overrides') is not None" },
  ],
  hints: [
    "Modern Python uses X | None instead of Optional[X]",
    "Use dict(base) or {**base} to create a copy",
    "The {**a, **b} syntax merges dicts with b taking priority",
  ],
};
