import { useCallback, useEffect, useState } from "react";
import { getProduct } from "../data/catalog";
import { printedPrice } from "../data/prices";
import type { Product, SizeRow } from "../data/types";
import {
  addItem,
  removeItem,
  setItemQuantity,
  type OrderDraft,
} from "./model";
import { loadOrder, notifyOrderChange, ORDER_CHANGE_EVENT, saveOrder } from "./storage";

export type ResolvedLine = {
  product: Product;
  size: SizeRow;
  quantity: number;
  itemIndex: number;
  printed: string;
};

function resolve(draft: OrderDraft): ResolvedLine[] {
  const lines: ResolvedLine[] = [];
  draft.items.forEach((item, itemIndex) => {
    const product = getProduct(item.productId);
    const size = product?.sizes[item.sizeIndex];
    if (!product || !size) return;
    lines.push({
      product,
      size,
      quantity: item.quantity,
      itemIndex,
      printed: printedPrice(size),
    });
  });
  return lines;
}

export function useOrder() {
  const [draft, setDraft] = useState<OrderDraft>(() => loadOrder());

  useEffect(() => {
    const refresh = () => setDraft(loadOrder());
    window.addEventListener(ORDER_CHANGE_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(ORDER_CHANGE_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const commit = useCallback((next: OrderDraft) => {
    saveOrder(next);
    setDraft(next);
    notifyOrderChange();
  }, []);

  const add = useCallback(
    (productId: string, sizeIndex: number, quantity: number) => {
      commit(addItem(loadOrder(), productId, sizeIndex, quantity));
    },
    [commit],
  );

  const setQuantity = useCallback(
    (index: number, quantity: number) => {
      commit(setItemQuantity(loadOrder(), index, quantity));
    },
    [commit],
  );

  const remove = useCallback(
    (index: number) => {
      commit(removeItem(loadOrder(), index));
    },
    [commit],
  );

  const setCustomerName = useCallback(
    (customerName: string) => {
      commit({ ...loadOrder(), customerName });
    },
    [commit],
  );

  const setShipToCountry = useCallback(
    (shipToCountry: string) => {
      commit({ ...loadOrder(), shipToCountry });
    },
    [commit],
  );

  return {
    draft,
    lines: resolve(draft),
    itemCount: draft.items.reduce((sum, item) => sum + item.quantity, 0),
    add,
    setQuantity,
    remove,
    setCustomerName,
    setShipToCountry,
  };
}
