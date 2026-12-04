import type { ReactNode } from "react";
import { useLocation } from "react-router";
import { useEffect } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" className="wrap">
        {children}
      </main>
      <Footer />
    </>
  );
}
