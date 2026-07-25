import { useState, useMemo } from "react";
import { NavLink, ResponsiveNavBar } from "../ui/NavBar";
import { ResponsiveContainer } from "../ui/Container";
import ProductGrid from "../features/product/components/ProductGrid";
import Search from "../ui/Search";
import { useProducts } from "../features/product/hooks/useProducts";
import HeaderMenu from "../ui/HeaderMenu";
import styled from "styled-components";
import { Link } from "react-router-dom";

const HeroSection = styled.div`
  text-align: center;
  padding: 3rem 1rem 1rem;
`;

const HeroTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.75rem;
`;

const HeroSubtitle = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.7;
  max-width: 500px;
  margin: 0 auto 1.5rem;
`;

const HeroButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const PrimaryLink = styled(Link)`
  display: inline-block;
  padding: 0.75rem 2rem;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-weight: 600;
  border-radius: 8px;
  text-decoration: none;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }
`;

const SecondaryLink = styled(Link)`
  display: inline-block;
  padding: 0.75rem 2rem;
  background: ${({ theme }) => theme.cards.default.backgroundColor};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
  border: 1px solid #ddd;
  border-radius: 8px;
  text-decoration: none;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }
`;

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
        <HeaderMenu />
      </ResponsiveNavBar>

      <HeroSection>
        <HeroTitle>Discover Amazing Products</HeroTitle>
        <HeroSubtitle>
          Browse our collection of top-quality items at great prices
        </HeroSubtitle>
        <HeroButtons>
          <PrimaryLink to="/cart">View Cart</PrimaryLink>
          <SecondaryLink to="/login">Login / Sign Up</SecondaryLink>
        </HeroButtons>
      </HeroSection>

      <ResponsiveContainer>
        <ProductGrid products={filteredProducts} />
      </ResponsiveContainer>
    </>
  );
}

export default Home;
