import { Navigate, useParams, useSearchParams } from "react-router";
import { productsInCategory } from "../../shared/data/catalog";
import { getCategory, type Water } from "../../shared/data/categories";
import { productMatchesSpecies, speciesById, speciesOptionsFor } from "../../shared/data/species";
import { NotFound } from "../../shared/ui/NotFound";
import { ProductCard } from "../../shared/ui/ProductCard";
import { SpeciesFilter } from "../../shared/ui/SpeciesFilter";
import { SpeciesIndex } from "../../shared/ui/SpeciesIndex";
import { usePageTitle } from "../../shared/ui/usePageTitle";

function sheetFor(water: Water): "saltwater" | "freshwater" {
  return water === "freshwater" ? "freshwater" : "saltwater";
}

export function CatalogPage() {
  const { categoryId } = useParams();
  const category = getCategory(categoryId);
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("species");

  usePageTitle(category?.title ?? "Catalog");

  if (categoryId === "frames") {
    return <Navigate to="/frames" replace />;
  }
  if (!category || category.water === "frames") {
    return <NotFound />;
  }

  const all = productsInCategory(category.id);
  const options = speciesOptionsFor(all);
  const active = requested && options.some((option) => option.id === requested) ? requested : null;
  const visible = all.filter((product) => productMatchesSpecies(product, active));
  const activeLabel = active ? speciesById(active)?.label : null;
  const sheet = sheetFor(category.water);

  function selectSpecies(id: string | null) {
    const next = new URLSearchParams(searchParams);
    if (id) next.set("species", id);
    else next.delete("species");
    setSearchParams(next, { replace: true });
  }

  return (
    <div data-testid="catalog">
      <h1>{category.title}</h1>
      <p className="lede">Source category: {category.sourceName}</p>
      <p className="caption">
        Species filter matches words in the printed name. Patterns with no species in the name stay
        under All. Nothing here assigns a fish that the sheet did not print.
      </p>
      <SpeciesFilter options={options} value={active} onChange={selectSpecies} />
      <p data-testid="catalog-count">
        {visible.length} of {all.length} {activeLabel ? `with “${activeLabel}” in the name` : "in this category"}
      </p>
      {visible.length === 0 ? (
        <p>No patterns in this category have that species in the name.</p>
      ) : (
        <div className="product-grid" data-testid="product-grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
      <div className="form-block">
        <SpeciesIndex sheet={sheet} />
        <p className="caption">Printed species sheet for this water. Reference art, not a stock list.</p>
      </div>
    </div>
  );
}
