import { NavLink, Outlet } from "react-router-dom";
import styled from "styled-components";

const Layout = styled.div`
  display: flex;
  min-height: 100vh;
`;

const Sidebar = styled.aside`
  width: 240px;
  background: ${({ theme }) => theme.cards.default.backgroundColor};
  border-right: 1px solid #eee;
  padding: 2rem 0;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;

  @media (max-width: 768px) {
    display: none;
  }
`;

const Logo = styled.h2`
  padding: 0 1.5rem;
  margin-bottom: 2rem;
  font-size: 1.4rem;
  color: ${({ theme }) => theme.colors.primary};
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const StyledNavLink = styled(NavLink)`
  display: block;
  padding: 0.75rem 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  transition: all 0.15s;
  border-left: 3px solid transparent;

  &:hover {
    background: ${({ theme }) => theme.cards.highlighted.backgroundColor};
  }

  &.active {
    border-left-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.cards.highlighted.backgroundColor};
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
  }
`;

const BackLink = styled(NavLink)`
  display: block;
  padding: 0.75rem 1.5rem;
  margin-top: auto;
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  font-size: 0.9rem;
  opacity: 0.7;
  border-top: 1px solid #eee;

  &:hover {
    opacity: 1;
  }
`;

const Main = styled.main`
  flex: 1;
  padding: 2rem;
  overflow-x: auto;
  background: ${({ theme }) => theme.colors.background};
`;

function DashboardLayout() {
  return (
    <Layout>
      <Sidebar>
        <Logo>Admin</Logo>
        <Nav>
          <StyledNavLink to="/dashboard">Overview</StyledNavLink>
          <StyledNavLink to="/dashboard/products">Products</StyledNavLink>
          <StyledNavLink to="/dashboard/orders">Orders</StyledNavLink>
        </Nav>
        <BackLink to="/">&larr; Back to Store</BackLink>
      </Sidebar>
      <Main>
        <Outlet />
      </Main>
    </Layout>
  );
}

export default DashboardLayout;
