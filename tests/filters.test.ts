import { describe, it, expect } from "vitest";
import { parseNum, matchesFilters, sortItems, getFilteredAndSortedProperties, getFilterOptions } from "../src/lib/filters";
import { properties } from "../src/content/properties";

describe("parseNum", () => {
  it("returns fallback for empty string", () => {
    expect(parseNum("", 42)).toBe(42);
  });

  it("returns fallback for whitespace string", () => {
    expect(parseNum("   ", 42)).toBe(42);
  });

  it("parses valid number", () => {
    expect(parseNum("100", 0)).toBe(100);
  });

  it("parses negative number", () => {
    expect(parseNum("-50", 0)).toBe(-50);
  });

  it("returns fallback for NaN", () => {
    expect(parseNum("abc", 42)).toBe(42);
  });

  it("returns fallback for Infinity", () => {
    expect(parseNum("Infinity", 42)).toBe(42);
  });
});

describe("matchesFilters", () => {
  const testProperty = properties[0]; // AE-1001: penthouse, Budapest, district v, price 685M, area 189
  const favorites = ["AE-1001"];

  it("returns true when no filters applied", () => {
    expect(matchesFilters(testProperty, {}, favorites, false)).toBe(true);
  });

  it("filters by city", () => {
    expect(matchesFilters(testProperty, { city: "Budapest" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { city: "Debrecen" }, favorites, false)).toBe(false);
  });

  it("filters by district", () => {
    expect(matchesFilters(testProperty, { district: "v" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { district: "xii" }, favorites, false)).toBe(false);
  });

  it("filters by type", () => {
    expect(matchesFilters(testProperty, { type: "penthouse" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { type: "villa" }, favorites, false)).toBe(false);
  });

  it("filters by condition", () => {
    expect(matchesFilters(testProperty, { condition: "resale" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { condition: "new" }, favorites, false)).toBe(false);
  });

  it("filters by featured", () => {
    expect(matchesFilters(testProperty, { featured: "1" }, favorites, false)).toBe(true);
    const nonFeatured = properties.find((p) => !p.featured)!;
    expect(matchesFilters(nonFeatured, { featured: "1" }, favorites, false)).toBe(false);
  });

  it("filters by minPrice", () => {
    expect(matchesFilters(testProperty, { minPrice: "100000000" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { minPrice: "1000000000" }, favorites, false)).toBe(false);
  });

  it("filters by maxPrice", () => {
    expect(matchesFilters(testProperty, { maxPrice: "1000000000" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { maxPrice: "100000000" }, favorites, false)).toBe(false);
  });

  it("filters by minArea", () => {
    expect(matchesFilters(testProperty, { minArea: "100" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { minArea: "200" }, favorites, false)).toBe(false);
  });

  it("filters by maxArea", () => {
    expect(matchesFilters(testProperty, { maxArea: "200" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { maxArea: "100" }, favorites, false)).toBe(false);
  });

  it("filters by rooms", () => {
    expect(matchesFilters(testProperty, { rooms: "3" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { rooms: "5" }, favorites, false)).toBe(false);
  });

  it("filters by beds", () => {
    expect(matchesFilters(testProperty, { beds: "2" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { beds: "4" }, favorites, false)).toBe(false);
  });

  it("filters by budget", () => {
    expect(matchesFilters(testProperty, { budget: "over" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { budget: "under" }, favorites, false)).toBe(false);
  });

  it("filters by amenities", () => {
    expect(matchesFilters(testProperty, { terrace: "1" }, favorites, false)).toBe(true);
    expect(matchesFilters(testProperty, { pool: "1" }, favorites, false)).toBe(false);
  });

  it("respects favoritesOnly mode", () => {
    expect(matchesFilters(testProperty, {}, favorites, true)).toBe(true);
    const other = properties.find((p) => p.id !== "AE-1001")!;
    expect(matchesFilters(other, {}, favorites, true)).toBe(false);
  });
});

describe("sortItems", () => {
  const items = [
    { ...properties[0], price: 500, floorArea: 100, createdAt: "2026-01-01" },
    { ...properties[1], price: 300, floorArea: 200, createdAt: "2026-01-02" },
    { ...properties[2], price: 700, floorArea: 150, createdAt: "2026-01-03" },
  ] as any;

  it("sorts by price low to high", () => {
    const sorted = sortItems(items, "low");
    expect(sorted.map((p) => p.price)).toEqual([300, 500, 700]);
  });

  it("sorts by price high to low", () => {
    const sorted = sortItems(items, "high");
    expect(sorted.map((p) => p.price)).toEqual([700, 500, 300]);
  });

  it("sorts by area descending", () => {
    const sorted = sortItems(items, "area");
    expect(sorted.map((p) => p.floorArea)).toEqual([200, 150, 100]);
  });

  it("sorts by newest first by default", () => {
    const sorted = sortItems(items, "");
    expect(sorted.map((p) => p.createdAt)).toEqual(["2026-01-03", "2026-01-02", "2026-01-01"]);
  });
});

describe("getFilteredAndSortedProperties", () => {
  const favorites = ["AE-1001"];

  it("returns all properties when no filters", () => {
    const result = getFilteredAndSortedProperties({}, favorites, false);
    expect(result.length).toBe(properties.length);
  });

  it("combines multiple filters", () => {
    const result = getFilteredAndSortedProperties(
      { district: "v", type: "penthouse" },
      favorites,
      false,
    );
    expect(result.every((p) => p.district === "v" && p.propertyType === "penthouse")).toBe(true);
  });

  it("applies sorting", () => {
    const result = getFilteredAndSortedProperties({ sort: "low" }, favorites, false);
    const prices = result.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});

describe("getFilterOptions", () => {
  it("returns options for hu locale", () => {
    const options = getFilterOptions("hu");
    expect(options.city.values.length).toBeGreaterThan(0);
    expect(options.district.values.length).toBe(5);
    expect(options.type.values.length).toBe(4);
    expect(options.condition.values.length).toBe(2);
    expect(options.budget.values.length).toBe(3);
  });

  it("returns options for en locale", () => {
    const options = getFilterOptions("en");
    expect(options.district.values[0][1]).toContain("District V");
  });
});