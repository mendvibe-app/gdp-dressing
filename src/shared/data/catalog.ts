import rawCatalog from "./catalog.json";
import type { CatalogFile, Product } from "./types";

export const catalog = rawCatalog as CatalogFile;
export const products: Product[] = catalog.products;

const byId = new Map<string, Product>(products.map((product) => [product.id, product]));

export function getProduct(id: string): Product | undefined {
  return byId.get(id);
}

export function productsInCategory(categoryId: string): Product[] {
  return products.filter((product) => product.category_id === categoryId);
}

export function assetUrl(path: string): string {
  return `/${path.replace(/^\/+/, "")}`;
}
