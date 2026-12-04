export type Water = "saltwater" | "freshwater" | "frames";

export type CategoryInfo = {
  id: string;
  title: string;
  sourceName: string;
  water: Water;
};

/**
 * Titles are navigation labels. `sourceName` is the category string printed
 * in catalog.json and must stay identical to it.
 */
export const categoryOrder: readonly CategoryInfo[] = [
  {
    id: "sw-generic",
    title: "Saltwater generic",
    sourceName: "SW generic Flies",
    water: "saltwater",
  },
  {
    id: "sw-flats",
    title: "Saltwater flats",
    sourceName: "SW Flats Flies",
    water: "saltwater",
  },
  {
    id: "sw-flies",
    title: "Saltwater flies",
    sourceName: "SW Flies",
    water: "saltwater",
  },
  {
    id: "sw-specific",
    title: "Saltwater specific",
    sourceName: "SW Specific Flies",
    water: "saltwater",
  },
  {
    id: "frames",
    title: "Frames",
    sourceName: "FRAMES",
    water: "frames",
  },
  {
    id: "fw-flies",
    title: "Freshwater flies",
    sourceName: "FW Flies",
    water: "freshwater",
  },
];

const byId = new Map(categoryOrder.map((category) => [category.id, category]));

export function getCategory(id: string | undefined): CategoryInfo | undefined {
  if (!id) return undefined;
  return byId.get(id);
}

export function categoriesForWater(water: Exclude<Water, "frames">): CategoryInfo[] {
  return categoryOrder.filter((category) => category.water === water);
}
