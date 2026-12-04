import { site } from "../../config/site";
import { Placeholder } from "./Placeholder";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <p className="footer-brand">{site.brandName}</p>
        <p>
          {site.ownerName}
          {" · "}
          <a href={`mailto:${site.orderEmail}`}>{site.orderEmail}</a>
        </p>
        <p data-testid="request-note-footer">{site.requestNotice}</p>
        <div className="placeholder" data-testid="instagram-placeholder">
          <p className="placeholder-label">Instagram</p>
          <p>
            <a href={site.instagramUrl} data-testid="instagram-footer-link">
              {site.instagramHandle}
            </a>
          </p>
        </div>
        <Placeholder label="Shipping" value={site.shippingTerms} testId="shipping-placeholder" tone="dark" />
        <Placeholder label="Ordering" value={site.orderingTerms} testId="ordering-placeholder" tone="dark" />
      </div>
    </footer>
  );
}
