import { productNeedsBetterPhoto } from "../../config/site";
import type { Product } from "./types";

export function photoFlag(product: Product): string | null {
  if (!productNeedsBetterPhoto(product.id)) return null;
  if (product.photo_quality === "weak-overexposed") {
    return "Needs a clearer photo — this print is overexposed.";
  }
  if (product.photo_quality === "weak-low-res") {
    return "Needs a clearer photo — this print is low resolution.";
  }
  return "Needs a clearer photo.";
}

export function imageAlt(product: Product): string {
  const kind = product.item_type === "frame" ? "Framed fiber art" : "Hand-tied fly";
  return `${kind}: ${product.name}`;
}
