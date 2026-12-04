import { useSearchParams } from "react-router";
import { productsInCategory } from "../../shared/data/catalog";
import { getCategory } from "../../shared/data/categories";
import { productMatchesSpecies, speciesById, speciesOptionsFor } from "../../shared/data/species";
import { ProductCard } from "../../shared/ui/ProductCard";
import { SpeciesFilter } from "../../shared/ui/SpeciesFilter";
import { SpeciesIndex } from "../../shared/ui/SpeciesIndex";
import { usePageTitle } from "../../shared/ui/usePageTitle";

export function FramesPage() {
  const category = getCategory("frames");
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("species");
  usePageTitle(category?.title ?? "Frames");

  const all = productsInCategory("frames");
  const options = speciesOptionsFor(all);
  const active = requested && options.some((option) => option.id === requested) ? requested : null;
  const visible = all.filter((product) => productMatchesSpecies(product, active));
  const activeLabel = active ? speciesById(active)?.label : null;

  function selectSpecies(id: string | null) {
    const next = new URLSearchParams(searchParams);
    if (id) next.set("species", id);
    else next.delete("species");
    setSearchParams(next, { replace: true });
  }

  return (
    <div data-testid="frames">
      <h1>{category?.title ?? "Frames"}</h1>
      <p className="lede">Source category: {category?.sourceName}. Framed fiber-art pieces.</p>
      <p className="caption">
        Species filter matches words in the printed name. Sailfish is printed on two piece names
        and is not on the silhouette sheet.
      </p>
      <SpeciesFilter options={options} value={active} onChange={selectSpecies} />
      <p data-testid="catalog-count">
        {visible.length} of {all.length}{" "}
        {activeLabel ? `with “${activeLabel}” in the name` : "framed pieces"}
      </p>
      <div className="product-grid" data-testid="product-grid">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="form-block">
        <SpeciesIndex sheet="saltwater" />
        <p className="caption">
          Printed saltwater species sheet. Reference art. The freshwater sheet is on the freshwater
          catalog.
        </p>
      </div>
    </div>
  );
}
