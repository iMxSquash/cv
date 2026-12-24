interface CategoryGroup<C extends string, T> {
  category: C;
  items: T[];
}

/** Items by category, in the order of `categories`; empty categories and uncategorized items are left out. */
export function groupByCategory<C extends string, T extends { category: C | null }>(
  categories: readonly C[],
  items: T[],
): CategoryGroup<C, T>[] {
  return categories
    .map((category) => ({
      category,
      items: items.filter((item) => item.category === category),
    }))
    .filter((group) => group.items.length > 0);
}
