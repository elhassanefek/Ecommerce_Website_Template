import { useState, useMemo } from "react";
import { NavLink, ResponsiveNavBar } from "../ui/NavBar";

import { ResponsiveContainer } from "../ui/Container";

import ProductGrid from "../features/product/components/ProductGrid";

import Search from "../ui/Search";
import { useProducts } from "../features/product/hooks/useProducts";
function Home() {
  const [query, setQuery] = useState("");
  const { products } = useProducts();

  const filteredProducts = useMemo(() => {
    if (!products || !query.trim()) return products;
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.title?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q),
    );
  }, [products, query]);

  return (
    <>
      <ResponsiveNavBar>
        <NavLink to="/">Home</NavLink>

        <Search query={query} setQuery={setQuery} />
        <NavLink to="/cart">Cart</NavLink>
      </ResponsiveNavBar>

      <ResponsiveContainer>
        <ProductGrid products={filteredProducts} />
      </ResponsiveContainer>
    </>
  );
}

export default Home;
