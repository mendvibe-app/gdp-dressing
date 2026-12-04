import { useState } from "react";
import { Link } from "react-router";
import { site } from "../../config/site";
import {
  buildOrderMailto,
  buildOrderRequestText,
  lineFromPrintedSize,
  mailtoMayBeTooLong,
} from "../../shared/order/order-text";
import { useOrder } from "../../shared/order/useOrder";
import { Placeholder } from "../../shared/ui/Placeholder";
import { usePageTitle } from "../../shared/ui/usePageTitle";

export function OrderListPage() {
  usePageTitle("Order list");
  const { draft, lines, setQuantity, remove, setCustomerName, setShipToCountry } = useOrder();
  const [copyStatus, setCopyStatus] = useState("");

  const body = buildOrderRequestText({
    lines: lines.map((line) => lineFromPrintedSize(line.product.name, line.size, line.quantity)),
    customerName: draft.customerName,
    shipToCountry: draft.shipToCountry,
  });
  const mailto = buildOrderMailto({
    to: site.orderEmail,
    subject: site.orderSubject,
    body,
  });
  const hasItems = lines.length > 0;
  const mailtoTooLong = mailtoMayBeTooLong(mailto);

  async function copyForInstagram() {
    try {
      await navigator.clipboard.writeText(body);
      setCopyStatus("Copied. Paste it into an Instagram direct message.");
    } catch {
      setCopyStatus("Clipboard was blocked. Select the request text below and copy it.");
    }
  }

  return (
    <div data-testid="order-list">
      <h1>Order list</h1>
      <p className="request-note" data-testid="request-note">
        {site.requestNotice}
      </p>
      {lines.length === 0 ? (
        <p data-testid="order-empty">
          The list is empty. <Link to="/">Browse the catalog</Link> and add a size and quantity.
        </p>
      ) : (
        <ul className="plain-list">
          {lines.map((line) => {
            const sizeLabel = line.size.hook ?? "(no hook size)";
            const label = `${line.product.name} ${sizeLabel}`;
            return (
              <li
                key={`${line.product.id}-${line.size.hook ?? "piece"}-${line.itemIndex}`}
                className="order-line"
                data-testid="order-line"
              >
                <h3>
                  <Link to={`/product/${line.product.id}`}>{line.product.name}</Link>
                </h3>
                <p>{sizeLabel}</p>
                <p className="printed">
                  {line.printed}
                  {line.size.note ? <span className="sheet-note">{line.size.note}</span> : null}
                </p>
                <label>
                  Qty
                  <span className="visually-hidden"> for {label}</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    value={line.quantity}
                    data-testid="line-qty"
                    onChange={(event) => {
                      const next = Number.parseInt(event.target.value, 10);
                      if (Number.isInteger(next) && next >= 1) setQuantity(line.itemIndex, next);
                    }}
                  />
                </label>
                <button
                  type="button"
                  className="button secondary"
                  data-testid="remove-line"
                  aria-label={`Remove ${label}`}
                  onClick={() => remove(line.itemIndex)}
                >
                  Remove
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <div className="customer-fields form-block">
        <label>
          Your name
          <input
            data-testid="customer-name"
            type="text"
            name="name"
            autoComplete="name"
            value={draft.customerName}
            onChange={(event) => setCustomerName(event.target.value)}
          />
        </label>
        <label>
          Ship-to country
          <input
            data-testid="ship-country"
            type="text"
            name="country"
            autoComplete="country-name"
            value={draft.shipToCountry}
            onChange={(event) => setShipToCountry(event.target.value)}
          />
        </label>
      </div>

      <div className="stack form-block">
        <Placeholder label="Ordering" value={site.orderingTerms} testId="ordering-placeholder-order" />
        <Placeholder label="Shipping" value={site.shippingTerms} testId="shipping-placeholder-order" />
      </div>

      <div className="order-actions form-block">
        {mailtoTooLong ? (
          <p data-testid="mailto-length-notice">
            This email link is long. Some mail apps cut it off — use Copy for Instagram DM if the
            message does not open in full.
          </p>
        ) : null}
        {hasItems ? (
          <a className="button" data-testid="email-order" href={mailto}>
            Email order request
          </a>
        ) : (
          <button className="button" type="button" data-testid="email-order" disabled>
            Email order request
          </button>
        )}
        <button
          className="button secondary"
          type="button"
          data-testid="copy-instagram"
          disabled={!hasItems}
          onClick={() => {
            if (hasItems) void copyForInstagram();
          }}
        >
          Copy for Instagram DM
        </button>
        <a className="button secondary" href={site.instagramUrl} data-testid="instagram-link">
          {site.instagramHandle}
        </a>
      </div>
      <p className="status" role="status" data-testid="copy-status">
        {copyStatus}
      </p>
      <section aria-labelledby="order-text-label">
        <p className="order-text-label" id="order-text-label">
          Request text
        </p>
        <pre className="order-text" data-testid="order-text">
          {body}
        </pre>
      </section>
    </div>
  );
}
