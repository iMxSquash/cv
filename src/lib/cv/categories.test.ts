import { describe, expect, it } from "vitest";

import { groupByCategory } from "./categories";

const CATEGORIES = ["website", "application", "automation"] as const;

describe("groupByCategory", () => {
  it("follows the category order and keeps the item order within a group", () => {
    const items = [
      { name: "bot", category: "automation" as const },
      { name: "site A", category: "website" as const },
      { name: "site B", category: "website" as const },
    ];

    expect(
      groupByCategory(CATEGORIES, items).map(({ category, items: group }) => [
        category,
        group.map((item) => item.name),
      ]),
    ).toEqual([
      ["website", ["site A", "site B"]],
      ["automation", ["bot"]],
    ]);
  });

  it("leaves out items without a category", () => {
    expect(groupByCategory(CATEGORIES, [{ category: null }])).toEqual([]);
  });
});
