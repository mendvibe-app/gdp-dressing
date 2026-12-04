import { NavLink } from "react-router";
import { useOrder } from "../order/useOrder";

export function Header() {
  const { itemCount } = useOrder();
  return (
    <header className="site-header">
      <NavLink className="brand-link" to="/" end>
        <img src="/brand/gdp-dressing-sw-logo.png" alt="GDP DRESSING lockup, fish outline and wordmark" />
      </NavLink>
      <nav className="nav" aria-label="Primary">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/frames">Frames</NavLink>
        <NavLink to="/order" data-testid="order-nav" aria-label={`Order list, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}>
          Order list
          <span className="order-count" data-testid="order-count">
            {itemCount}
          </span>
        </NavLink>
      </nav>
    </header>
  );
}
