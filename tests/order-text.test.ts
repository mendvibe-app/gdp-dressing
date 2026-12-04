import { describe, expect, it } from "vitest";
import { site } from "../src/config/site";
import { getProduct } from "../src/shared/data/catalog";
import { addItem, emptyDraft, pruneDraft, removeItem, setItemQuantity } from "../src/shared/order/model";
import {
  buildOrderMailto,
  buildOrderRequestText,
  lineFromPrintedSize,
  mailtoMayBeTooLong,
} from "../src/shared/order/order-text";

describe("order request text", () => {
  it("lists name, country, size, quantity, and the printed price with no total", () => {
    const candy = getProduct("ultimate-candy");
    const half = getProduct("half-and-half");
    const frame = getProduct("mahi-mahi");
    expect(candy && half && frame).toBeTruthy();
    if (!candy || !half || !frame) return;

    const mismatched = candy.sizes.find((size) => size.hook === "# 01");
    const ditto = half.sizes.find((size) => size.same_as_previous);
    const frameSize = frame.sizes[0];
    expect(mismatched && ditto && frameSize).toBeTruthy();
    if (!mismatched || !ditto || !frameSize) return;

    const text = buildOrderRequestText({
      customerName: "Ada Lovelace",
      shipToCountry: "Italy",
      lines: [
        lineFromPrintedSize(candy.name, mismatched, 2),
        lineFromPrintedSize(half.name, ditto, 1),
        lineFromPrintedSize(frame.name, frameSize, 1),
      ],
    });

    expect(text).toContain(site.requestNotice);
    expect(text).toContain("Name: Ada Lovelace");
    expect(text).toContain("Ship-to country: Italy");
    expect(text).toContain(`1. Ultimate Candy | # 01 | qty 2 | ${mismatched.printed}`);
    expect(ditto.note).toBeTruthy();
    expect(text).toContain(
      `2. Half & Half | # 01 | qty 1 | ${ditto.printed} — ${ditto.note}`,
    );
    expect(text).toContain(ditto.printed);
    expect(text).toContain(`3. Mahi Mahi | (no hook size) | qty 1 | ${frameSize.printed}`);
    expect(text).not.toContain("28");
    expect(text.toLowerCase()).not.toContain("estimate");
    expect(text.split("\n").some((line) => /^total\b/i.test(line))).toBe(false);

    const href = buildOrderMailto({
      to: site.orderEmail,
      subject: site.orderSubject,
      body: text,
    });
    expect(href.startsWith(`mailto:${site.orderEmail}?`)).toBe(true);
    const parsed = new URL(href);
    expect(parsed.searchParams.get("subject")).toBe(site.orderSubject);
    expect(parsed.searchParams.get("body")).toBe(text);
  });

  it("keeps empty customer fields in the text", () => {
    const text = buildOrderRequestText({
      customerName: "",
      shipToCountry: "",
      lines: [],
    });
    expect(text).toContain("Name: \n");
    expect(text).toContain("Ship-to country: \n");
    expect(text).toContain("(none)");
  });

  it("leaves a non-ditto printed price unchanged and flags long mailto links", () => {
    const candy = getProduct("ultimate-candy");
    const row = candy?.sizes.find((size) => size.hook === "# 01" && !size.same_as_previous);
    expect(row).toBeTruthy();
    if (!candy || !row) return;

    const text = buildOrderRequestText({
      customerName: "Ada",
      shipToCountry: "Italy",
      lines: [lineFromPrintedSize(candy.name, row, 1)],
    });
    const itemLine = text.split("\n").find((line) => line.startsWith("1. "));
    expect(itemLine).toBe(`1. ${candy.name} | ${row.hook} | qty 1 | ${row.printed}`);

    const href = buildOrderMailto({
      to: site.orderEmail,
      subject: site.orderSubject,
      body: text,
    });
    expect(mailtoMayBeTooLong(href)).toBe(false);
    expect(mailtoMayBeTooLong(`${href}${"x".repeat(1800)}`)).toBe(true);
  });
});

describe("order list edits", () => {
  it("merges quantity for the same pattern and size", () => {
    const once = addItem(emptyDraft(), "ultimate-candy", 0, 1);
    const twice = addItem(once, "ultimate-candy", 0, 2);
    expect(twice.items).toEqual([{ productId: "ultimate-candy", sizeIndex: 0, quantity: 3 }]);
    const otherSize = addItem(twice, "ultimate-candy", 1, 1);
    expect(otherSize.items).toHaveLength(2);
  });

  it("edits and removes lines", () => {
    const draft = addItem(emptyDraft(), "shark-fly", 0, 4);
    expect(setItemQuantity(draft, 0, 0).items[0]?.quantity).toBe(4);
    expect(setItemQuantity(draft, 0, 2).items[0]?.quantity).toBe(2);
    expect(removeItem(draft, 0).items).toEqual([]);
  });

  it("drops lines that no longer match the catalog", () => {
    const draft = {
      ...emptyDraft(),
      items: [
        { productId: "missing-fly", sizeIndex: 0, quantity: 1 },
        { productId: "ultimate-candy", sizeIndex: 99, quantity: 1 },
        { productId: "ultimate-candy", sizeIndex: 0, quantity: 1 },
      ],
    };
    expect(pruneDraft(draft).items).toEqual([
      { productId: "ultimate-candy", sizeIndex: 0, quantity: 1 },
    ]);
  });
});
