import { emptyDraft, normalizeDraft, pruneDraft, type OrderDraft } from "./model";

export const ORDER_STORAGE_KEY = "gdp-dressing-order-v1";

function canStore(): boolean {
  return typeof localStorage !== "undefined";
}

export function loadOrder(): OrderDraft {
  if (!canStore()) return emptyDraft();
  try {
    const raw = localStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return emptyDraft();
    const normalized = normalizeDraft(JSON.parse(raw) as unknown);
    const pruned = pruneDraft(normalized);
    if (JSON.stringify(pruned) !== JSON.stringify(normalized)) {
      localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(pruned));
    }
    return pruned;
  } catch {
    return emptyDraft();
  }
}

export function saveOrder(draft: OrderDraft): void {
  if (!canStore()) return;
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(draft));
}

export const ORDER_CHANGE_EVENT = "gdp-order-change";

export function notifyOrderChange(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(ORDER_CHANGE_EVENT));
}
