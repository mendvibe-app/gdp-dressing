import { getProduct } from "../data/catalog";

export type OrderItem = {
  productId: string;
  sizeIndex: number;
  quantity: number;
};

export type OrderDraft = {
  items: OrderItem[];
  customerName: string;
  shipToCountry: string;
};

export function emptyDraft(): OrderDraft {
  return { items: [], customerName: "", shipToCountry: "" };
}

export function addItem(
  draft: OrderDraft,
  productId: string,
  sizeIndex: number,
  quantity: number,
): OrderDraft {
  if (!Number.isInteger(quantity) || quantity < 1) return draft;
  const items = draft.items.map((item) => ({ ...item }));
  const existing = items.findIndex(
    (item) => item.productId === productId && item.sizeIndex === sizeIndex,
  );
  if (existing >= 0) {
    const current = items[existing];
    if (current) current.quantity += quantity;
  } else {
    items.push({ productId, sizeIndex, quantity });
  }
  return { ...draft, items };
}

export function setItemQuantity(draft: OrderDraft, index: number, quantity: number): OrderDraft {
  if (!Number.isInteger(quantity) || quantity < 1) return draft;
  if (index < 0 || index >= draft.items.length) return draft;
  const items = draft.items.map((item, itemIndex) =>
    itemIndex === index ? { ...item, quantity } : item,
  );
  return { ...draft, items };
}

export function removeItem(draft: OrderDraft, index: number): OrderDraft {
  return {
    ...draft,
    items: draft.items.filter((_, itemIndex) => itemIndex !== index),
  };
}

export function pruneDraft(draft: OrderDraft): OrderDraft {
  return {
    ...draft,
    items: draft.items.filter((item) => {
      const product = getProduct(item.productId);
      if (!product) return false;
      if (!Number.isInteger(item.sizeIndex) || item.sizeIndex < 0) return false;
      if (item.sizeIndex >= product.sizes.length) return false;
      return Number.isInteger(item.quantity) && item.quantity >= 1;
    }),
  };
}

export function normalizeDraft(value: unknown): OrderDraft {
  if (!value || typeof value !== "object") return emptyDraft();
  const record = value as Record<string, unknown>;
  const rawItems = Array.isArray(record.items) ? record.items : [];
  const items: OrderItem[] = [];
  for (const raw of rawItems) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as Record<string, unknown>;
    if (typeof item.productId !== "string") continue;
    if (typeof item.sizeIndex !== "number" || !Number.isInteger(item.sizeIndex)) continue;
    if (typeof item.quantity !== "number" || !Number.isInteger(item.quantity)) continue;
    items.push({
      productId: item.productId,
      sizeIndex: item.sizeIndex,
      quantity: item.quantity,
    });
  }
  return {
    items,
    customerName: typeof record.customerName === "string" ? record.customerName : "",
    shipToCountry: typeof record.shipToCountry === "string" ? record.shipToCountry : "",
  };
}
