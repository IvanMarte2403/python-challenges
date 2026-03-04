import type { Exercise } from "@/types/exercise";

export const realWorld: Exercise = {
  slug: "real-world",
  title: "Data Processing Pipeline",
  order: 10,
  difficulty: "medium",
  topic: "Real-World",
  description: `Create a function called \`process_sales\` that analyzes sales data.

**Requirements:**
- Input: list of dicts with keys "product" (str), "quantity" (int), "price" (float)
- Return a dict with:
  - "total_revenue": sum of quantity * price for all items (rounded to 2 decimals)
  - "top_product": product name with highest revenue
  - "avg_price": average price across all items (rounded to 2 decimals)
  - "item_count": total number of items sold (sum of quantities)
- Use type hints, list comprehensions, and built-in functions`,
  examples: [
    {
      input: 'process_sales([{"product": "A", "quantity": 5, "price": 10.0}, {"product": "B", "quantity": 2, "price": 25.0}])',
      output: '{"total_revenue": 100.0, "top_product": "A", "avg_price": 17.5, "item_count": 7}',
    },
  ],
  starterCode: `def process_sales(sales: list[dict[str, object]]) -> dict[str, object]:
    # Analyze the sales data
    pass
`,
  solution: `def process_sales(sales: list[dict[str, object]]) -> dict[str, object]:
    revenues = {s["product"]: s["quantity"] * s["price"] for s in sales}
    prices = [s["price"] for s in sales]
    quantities = [s["quantity"] for s in sales]
    return {
        "total_revenue": round(sum(revenues.values()), 2),
        "top_product": max(revenues, key=revenues.get),
        "avg_price": round(sum(prices) / len(prices), 2),
        "item_count": sum(quantities),
    }
`,
  tests: [
    {
      label: "Basic sales",
      assertion:
        'assert process_sales([{"product": "A", "quantity": 5, "price": 10.0}, {"product": "B", "quantity": 2, "price": 25.0}]) == {"total_revenue": 100.0, "top_product": "A", "avg_price": 17.5, "item_count": 7}',
    },
    {
      label: "Single product",
      assertion:
        'assert process_sales([{"product": "X", "quantity": 3, "price": 15.0}]) == {"total_revenue": 45.0, "top_product": "X", "avg_price": 15.0, "item_count": 3}',
    },
    {
      label: "Top product by revenue",
      assertion:
        'assert process_sales([{"product": "Cheap", "quantity": 100, "price": 1.0}, {"product": "Pricey", "quantity": 1, "price": 200.0}])["top_product"] == "Pricey"',
    },
  ],
  hints: [
    "Use dict comprehension to calculate revenue per product",
    "max(dict, key=dict.get) finds the key with max value",
    "round(value, 2) rounds to 2 decimal places",
  ],
};
