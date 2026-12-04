import { Link } from "react-router";
import { assetUrl } from "../data/catalog";
import { imageAlt, photoFlag } from "../data/photos";
import { printedPrice } from "../data/prices";
import type { Product } from "../data/types";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const first = product.sizes[0];
  const flag = photoFlag(product);
  return (
    <Link className="card" to={`/product/${product.id}`} data-testid={`product-card-${product.id}`}>
      <img
        className="card-photo"
        src={assetUrl(product.thumb)}
        alt={imageAlt(product)}
        loading="lazy"
        decoding="async"
      />
      <span className="card-body">
        <h3>{product.name}</h3>
        {flag ? <span className="photo-flag">{flag}</span> : null}
        {first ? (
          <span className="printed" data-testid={`card-price-${product.id}`}>
            {printedPrice(first)}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
