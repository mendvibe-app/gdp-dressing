import { Link } from "react-router";
import { site } from "../../config/site";
import { productsInCategory } from "../../shared/data/catalog";
import { categoriesForWater, getCategory } from "../../shared/data/categories";
import { Placeholder } from "../../shared/ui/Placeholder";
import { SpeciesIndex } from "../../shared/ui/SpeciesIndex";
import { usePageTitle } from "../../shared/ui/usePageTitle";

function Tile({ categoryId, to }: { categoryId: string; to: string }) {
  const category = getCategory(categoryId);
  if (!category) return null;
  const count = productsInCategory(category.id).length;
  return (
    <Link className="tile" to={to} data-testid={`category-tile-${category.id}`}>
      <h3>{category.title}</h3>
      <span className="source-name">{category.sourceName}</span>
      <span className="count">
        {count} {count === 1 ? "piece" : "pieces"}
      </span>
    </Link>
  );
}

export function HomePage() {
  usePageTitle(site.brandName);
  const frames = getCategory("frames");
  const frameCount = productsInCategory("frames").length;

  return (
    <div data-testid="home">
      <section className="hero">
        <img
          className="hero-lockup"
          src="/brand/gdp-dressing-sw-logo.png"
          alt="GDP DRESSING lockup, fish outline and wordmark"
        />
        <h1>{site.brandName}</h1>
        <p className="lede">
          {site.ownerName}. Hand-tied flies and framed fiber art, with prices copied from the
          printed sheets.
        </p>
        <Placeholder label="About" value={site.aboutText} testId="about-placeholder" tone="dark" />
      </section>

      <section className="section" data-testid="saltwater-split">
        <div className="section-head">
          <h2>Saltwater</h2>
        </div>
        <SpeciesIndex sheet="saltwater" />
        <p className="caption">Printed saltwater species sheet. Reference art, not a stock list.</p>
        <div className="tile-grid">
          {categoriesForWater("saltwater").map((category) => (
            <Tile key={category.id} categoryId={category.id} to={`/catalog/${category.id}`} />
          ))}
        </div>
      </section>

      <section className="section" data-testid="freshwater-split">
        <div className="section-head">
          <h2>Freshwater</h2>
          <div className="water-mark">
            <img
              src="/brand/gdp-dressing-fw-logo.png"
              alt="GDP DRESSING freshwater lockup, dry-fly mark and Giovanni De Pace"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <SpeciesIndex sheet="freshwater" />
        <p className="caption">Printed freshwater species sheet. Reference art, not a stock list.</p>
        <div className="tile-grid">
          {categoriesForWater("freshwater").map((category) => (
            <Tile key={category.id} categoryId={category.id} to={`/catalog/${category.id}`} />
          ))}
        </div>
      </section>

      <section className="section" data-testid="frames-section">
        <div className="section-head">
          <h2>Frames</h2>
        </div>
        <p className="caption">
          {frames?.sourceName}. {frameCount} framed fiber-art pieces.
        </p>
        <div className="tile-grid">
          <Tile categoryId="frames" to="/frames" />
        </div>
      </section>
    </div>
  );
}
