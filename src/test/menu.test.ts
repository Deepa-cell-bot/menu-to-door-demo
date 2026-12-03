import { describe, expect, it } from "vitest";
import { filterMenuItems, MENU_ITEMS } from "@/lib/menu-data";

describe("menu search and category filtering", () => {
  it("returns all items when search is empty and category is All", () => {
    expect(filterMenuItems(MENU_ITEMS, "", "All")).toHaveLength(MENU_ITEMS.length);
  });

  it("filters by category accurately", () => {
    const desserts = filterMenuItems(MENU_ITEMS, "", "Desserts");
    expect(desserts.length).toBeGreaterThan(0);
    expect(desserts.every((item) => item.category === "Desserts")).toBe(true);
  });

  it("searches food items by name case-insensitively", () => {
    const matches = filterMenuItems(MENU_ITEMS, "salmon", "All");
    expect(matches.map((item) => item.id)).toEqual(["citrus-seared-salmon"]);
  });

  it("combines category and name filters", () => {
    expect(filterMenuItems(MENU_ITEMS, "salmon", "Desserts")).toHaveLength(0);
    expect(filterMenuItems(MENU_ITEMS, "salmon", "Mains")).toHaveLength(1);
  });
});