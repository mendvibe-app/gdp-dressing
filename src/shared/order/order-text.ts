import { site } from "../../config/site";
import { printedPrice } from "../data/prices";
import type { SizeRow } from "../data/types";

export type OrderLineInput = {
  name: string;
  /** Hook size as printed, or null when the piece has no hook (frames). */
  sizeLabel: string | null;
  quantity: number;
  printedPrice: string;
};

export function lineFromPrintedSize(
  name: string,
  size: SizeRow,
  quantity: number,
): OrderLineInput {
  return {
    name,
    sizeLabel: size.hook,
    quantity,
    printedPrice: printedPrice(size),
  };
}

export function buildOrderRequestText(args: {
  lines: readonly OrderLineInput[];
  customerName: string;
  shipToCountry: string;
}): string {
  const itemLines = args.lines.map((line, index) => {
    const size = line.sizeLabel ?? "(no hook size)";
    return `${index + 1}. ${line.name} | ${size} | qty ${line.quantity} | ${line.printedPrice}`;
  });

  return [
    `${site.brandName} — order request`,
    site.requestNotice,
    "",
    `Name: ${args.customerName}`,
    `Ship-to country: ${args.shipToCountry}`,
    "",
    "Items:",
    ...(itemLines.length > 0 ? itemLines : ["(none)"]),
    "",
  ].join("\n");
}

export function buildOrderMailto(args: { to: string; subject: string; body: string }): string {
  const query = `subject=${encodeURIComponent(args.subject)}&body=${encodeURIComponent(args.body)}`;
  return `mailto:${args.to}?${query}`;
}
