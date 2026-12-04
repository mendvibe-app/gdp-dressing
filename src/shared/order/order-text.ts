import { site } from "../../config/site";
import { printedPrice } from "../data/prices";
import type { SizeRow } from "../data/types";

export type OrderLineInput = {
  name: string;
  /** Hook size as printed, or null when the piece has no hook (frames). */
  sizeLabel: string | null;
  quantity: number;
  printedPrice: string;
  /**
   * Stored sheet note for a ditto price row. The printed price stays verbatim;
   * the note is appended so a bare ditto mark is not the only price Giovanni sees.
   */
  note?: string | null;
};

/** Some mail apps drop or truncate mailto links around this length. */
export const MAILTO_LENGTH_NOTICE = 1800;

export function mailtoMayBeTooLong(href: string, limit = MAILTO_LENGTH_NOTICE): boolean {
  return href.length > limit;
}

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
    note: size.same_as_previous ? size.note : null,
  };
}

export function buildOrderRequestText(args: {
  lines: readonly OrderLineInput[];
  customerName: string;
  shipToCountry: string;
}): string {
  const itemLines = args.lines.map((line, index) => {
    const size = line.sizeLabel ?? "(no hook size)";
    const price = line.note ? `${line.printedPrice} — ${line.note}` : line.printedPrice;
    return `${index + 1}. ${line.name} | ${size} | qty ${line.quantity} | ${price}`;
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
