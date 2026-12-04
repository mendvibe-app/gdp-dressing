import type { SizeRow } from "./types";

/** The only price string the UI may show. Never format eur/usd into a new price. */
export function printedPrice(size: SizeRow): string {
  return size.printed;
}
