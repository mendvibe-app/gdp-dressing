import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { useOrder } from "../../shared/order/useOrder";
import type { Product } from "../../shared/data/types";

type AddToOrderProps = {
  product: Product;
};

export function AddToOrder({ product }: AddToOrderProps) {
  const hasHooks = product.sizes.some((size) => size.hook);
  const [sizeIndex, setSizeIndex] = useState(product.sizes.length === 1 ? 0 : -1);
  const [qtyText, setQtyText] = useState("1");
  const [status, setStatus] = useState("");
  const { add } = useOrder();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const quantity = Number.parseInt(qtyText, 10);
    if (!Number.isInteger(quantity) || quantity < 1) {
      setStatus("Enter a quantity of at least 1.");
      return;
    }
    if (hasHooks && (sizeIndex < 0 || !product.sizes[sizeIndex])) {
      setStatus("Choose a hook size.");
      return;
    }
    const index = hasHooks ? sizeIndex : 0;
    const size = product.sizes[index];
    if (!size) {
      setStatus("This piece has no printed price row.");
      return;
    }
    add(product.id, index, quantity);
    const sizeBit = size.hook ? `, ${size.hook}` : "";
    setStatus(`Added ${product.name}${sizeBit}, quantity ${quantity}, to the order list.`);
  }

  return (
    <form className="order-form" onSubmit={onSubmit} data-testid="add-to-order-form">
      {hasHooks ? (
        <label>
          Hook size
          <select
            data-testid="size-select"
            value={sizeIndex < 0 ? "" : String(sizeIndex)}
            onChange={(event) => {
              const next = event.target.value;
              setSizeIndex(next === "" ? -1 : Number.parseInt(next, 10));
            }}
            required
          >
            {product.sizes.length > 1 ? <option value="">Choose a size</option> : null}
            {product.sizes.map((size, index) => (
              <option key={`${size.hook ?? "piece"}-${index}`} value={index}>
                {size.hook}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label>
        Quantity
        <input
          data-testid="qty-input"
          type="number"
          inputMode="numeric"
          min={1}
          step={1}
          value={qtyText}
          onChange={(event) => setQtyText(event.target.value)}
          required
        />
      </label>
      <button className="button" type="submit" data-testid="add-to-order">
        Add to order list
      </button>
      <p className="status" role="status" data-testid="add-status">
        {status}
      </p>
      <p>
        <Link to="/order">Open the order list</Link>
      </p>
    </form>
  );
}
