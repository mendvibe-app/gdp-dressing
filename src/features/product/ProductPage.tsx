import { Link, useParams } from "react-router";
import { assetUrl, getProduct } from "../../shared/data/catalog";
import { getCategory } from "../../shared/data/categories";
import { imageAlt, photoFlag } from "../../shared/data/photos";
import { printedPrice } from "../../shared/data/prices";
import { NotFound } from "../../shared/ui/NotFound";
import { usePageTitle } from "../../shared/ui/usePageTitle";
import { AddToOrder } from "./AddToOrder";

export function ProductPage() {
  const { slug } = useParams();
  const product = slug ? getProduct(slug) : undefined;
  usePageTitle(product?.name ?? "Not found");

  if (!product) return <NotFound />;

  const category = getCategory(product.category_id);
  const backTo = product.item_type === "frame" ? "/frames" : `/catalog/${product.category_id}`;
  const flag = photoFlag(product);
  const showColors = product.item_type === "fly";

  return (
    <article data-testid="product">
      <p className="crumb">
        <Link to="/">Home</Link>
        {" / "}
        <Link to={backTo}>{category?.title ?? product.category}</Link>
        {" / "}
        <span>{product.name}</span>
      </p>
      <div className="product-layout">
        <figure>
          <img
            className="product-photo"
            src={assetUrl(product.image)}
            width={product.photo.width}
            height={product.photo.height}
            alt={imageAlt(product)}
            decoding="async"
          />
          {flag ? (
            <figcaption className="photo-flag" data-testid="photo-flag">
              {flag}
            </figcaption>
          ) : null}
        </figure>
        <div className="stack">
          <h1>{product.name}</h1>
          <p className="source-name">
            {product.category}
            {category ? ` · ${category.title}` : ""}
          </p>
          {showColors ? (
            <section>
              <h2>Colors</h2>
              {product.colors.length > 0 ? (
                <ul data-testid="color-list">
                  {product.colors.map((color, index) => (
                    <li key={`${color}-${index}`}>{color}</li>
                  ))}
                </ul>
              ) : (
                <p data-testid="colors-missing">Ask Giovanni</p>
              )}
            </section>
          ) : null}
          <div className="size-table-wrap">
            <table data-testid="size-price-table">
              <caption>Sizes and prices as printed</caption>
              <thead>
                <tr>
                  <th scope="col">Hook</th>
                  <th scope="col">As printed</th>
                </tr>
              </thead>
              <tbody>
                {product.sizes.map((size, index) => (
                  <tr key={`${size.printed}-${index}`}>
                    <td>{size.hook ?? ""}</td>
                    <td>
                      <span className="printed">{printedPrice(size)}</span>
                      {size.note ? <span className="sheet-note">{size.note}</span> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {product.notes.length > 0 ? (
            <section data-testid="printed-notes">
              <h2>Printed note</h2>
              <ul>
                {product.notes.map((note, index) => (
                  <li key={`${note}-${index}`}>{note}</li>
                ))}
              </ul>
            </section>
          ) : null}
          <AddToOrder key={product.id} product={product} />
        </div>
      </div>
    </article>
  );
}
