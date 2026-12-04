import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { needsBetterPhoto } from "../src/config/site";
import { products } from "../src/shared/data/catalog";
import { categoryOrder } from "../src/shared/data/categories";
import { printedPrice } from "../src/shared/data/prices";
import { matchingSpeciesIds } from "../src/shared/data/species";
import type { Product } from "../src/shared/data/types";

const root = path.resolve(import.meta.dirname, "..");
const catalogPath = path.join(root, "src/shared/data/catalog.json");
const file = JSON.parse(fs.readFileSync(catalogPath, "utf8")) as { products: Product[] };

describe("catalog data", () => {
  it("has 71 products, 61 flies, and 10 frames", () => {
    expect(file.products).toHaveLength(71);
    expect(products).toHaveLength(71);
    expect(products.filter((product) => product.item_type === "fly")).toHaveLength(61);
    expect(products.filter((product) => product.item_type === "frame")).toHaveLength(10);
    expect(new Set(products.map((product) => product.id)).size).toBe(71);
  });

  it("keeps every printed price identical to catalog.json", () => {
    expect(products.map((product) => product.id)).toEqual(file.products.map((product) => product.id));
    products.forEach((product, index) => {
      const source = file.products[index];
      expect(source).toBeDefined();
      if (!source) return;
      expect(product.name).toBe(source.name);
      expect(product.colors).toEqual(source.colors);
      expect(product.sizes.map((size) => printedPrice(size))).toEqual(
        source.sizes.map((size) => size.printed),
      );
    });
  });

  it("keeps known printed oddities verbatim", () => {
    const candy = file.products.find((product) => product.id === "ultimate-candy");
    const mismatched = candy?.sizes.find((size) => size.hook === "# 01");
    expect(mismatched?.printed).toBe("# 01     14 Euros / 15 USD");
    expect(mismatched?.eur).toBe(14);
    expect(mismatched?.usd).toBe(15);
    expect(candy?.colors).toContain("Purple / fucsia / white");

    const jungle = file.products.find((product) => product.id === "u-c-jungle-popp");
    expect(jungle?.colors).toContain("All. White");

    const lamborghini = file.products.find((product) => product.id === "lamborghini");
    expect(lamborghini?.colors).toEqual([]);
    expect(lamborghini?.colors_listed).toBe(false);

    const andino = file.products.find((product) => product.id === "andino");
    expect(andino?.notes).toEqual(["a"]);

    const arapaima = file.products.find((product) => product.id === "n-and-b-arapaima");
    expect(arapaima?.sizes[0]?.printed).toBe("# 4/0     Euros 30");

    const poly = file.products.find((product) => product.id === "poly-minnow-sp");
    expect(poly?.colors.filter((color) => color === "Tan / White")).toHaveLength(2);

    const half = file.products.find((product) => product.id === "half-and-half");
    const ditto = half?.sizes.find((size) => size.same_as_previous);
    expect(ditto?.printed.endsWith("‘’")).toBe(true);
    expect(ditto?.printed.includes("'")).toBe(false);
  });

  it("has an image and a thumb file for every product", () => {
    for (const product of products) {
      expect(fs.existsSync(path.join(root, "public", product.image)), product.image).toBe(true);
      expect(fs.existsSync(path.join(root, "public", product.thumb)), product.thumb).toBe(true);
    }
  });

  it("marks the weak photos and only those", () => {
    const weak = products
      .filter((product) => product.photo_quality.startsWith("weak"))
      .map((product) => product.id)
      .sort();
    expect([...needsBetterPhoto].sort()).toEqual(weak);
    expect(weak).toEqual([
      "fd-jungle",
      "howy-popp",
      "howy-popp-articulated",
      "merkin-crab",
      "u-c-jungle-popp",
      "uc-popp",
    ]);
  });

  it("uses the printed category strings", () => {
    for (const category of categoryOrder) {
      const rows = products.filter((product) => product.category_id === category.id);
      expect(rows.length).toBeGreaterThan(0);
      for (const product of rows) {
        expect(product.category).toBe(category.sourceName);
      }
    }
    const known = new Set(categoryOrder.map((category) => category.id));
    for (const product of products) {
      expect(known.has(product.category_id)).toBe(true);
    }
  });

  it("matches species only from the printed name", () => {
    expect(matchingSpeciesIds("Ultimate Candy")).toEqual([]);
    expect(matchingSpeciesIds("Bone Deceiver")).toEqual([]);
    expect(matchingSpeciesIds("Bass Slider")).toEqual(["bass"]);
    expect(matchingSpeciesIds("GT & Tarpon Brush Fly")).toEqual(["tarpon", "gt"]);
    expect(matchingSpeciesIds("SailFish")).toEqual(["sailfish"]);
    expect(matchingSpeciesIds("Sail Fish & Mahi")).toEqual(["mahi", "sailfish"]);
    expect(matchingSpeciesIds("N&B Arapaima")).toEqual(["arapaima"]);
  });
});
