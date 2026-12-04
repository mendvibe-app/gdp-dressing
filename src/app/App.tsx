import { HashRouter, Route, Routes } from "react-router";
import { CatalogPage } from "../features/catalog";
import { FramesPage } from "../features/frames";
import { HomePage } from "../features/home";
import { OrderListPage } from "../features/order-list";
import { ProductPage } from "../features/product";
import { NotFound } from "../shared/ui/NotFound";
import { Shell } from "../shared/ui/Shell";

export function App() {
  return (
    <HashRouter>
      <Shell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog/:categoryId" element={<CatalogPage />} />
          <Route path="/frames" element={<FramesPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/order" element={<OrderListPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Shell>
    </HashRouter>
  );
}
