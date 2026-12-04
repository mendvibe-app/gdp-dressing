import { Link } from "react-router";
import { usePageTitle } from "./usePageTitle";

export function NotFound() {
  usePageTitle("Not found");
  return (
    <section data-testid="not-found">
      <h1>That page is not in the catalog</h1>
      <p className="lede">
        <Link to="/">Back to GDP DRESSING</Link>
      </p>
    </section>
  );
}
