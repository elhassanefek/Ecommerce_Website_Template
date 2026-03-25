import { NavLink, ResponsiveNavBar } from "../ui/NavBar";

import { ResponsiveContainer } from "../ui/Container";

import ProductGrid from "../features/product/components/ProductGrid";

import Search from "../ui/Search";
import { useProducts } from "../features/product/hooks/useProducts";
function Home() {
  const { products } = useProducts();
  return (
    <>
      <ResponsiveNavBar>
        <NavLink to="/">Home</NavLink>

        <Search />
        <NavLink to="/cart">Cart</NavLink>
      </ResponsiveNavBar>

      <ResponsiveContainer>
        <ProductGrid products={products} />
      </ResponsiveContainer>
    </>
  );
}

export default Home;
