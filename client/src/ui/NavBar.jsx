import styled from "styled-components";
import { Link } from "react-router-dom";

const StyledNav = styled.nav`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.layout.padding};
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.background};
  box-shadow: ${({ theme }) =>
    theme.settings.shadow ? "0 2px 6px rgba(0,0,0,0.1)" : "none"};
  border-radius: ${({ theme }) => theme.settings.borderRadius};
`;

const NavLink = styled(Link)`
  color: ${({ theme }) => theme.colors.text};
  margin-right: ${({ theme }) => theme.layout.gap};
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.linkHover};
  }
`;
const ResponsiveNavBar = styled(StyledNav)`
  @media (max-width: 768px) {
    padding: ${({ theme }) => theme.layout.mobilePadding};
    max-width: 100%;
  }
  @media (max-width: 1024px) and (min-width: 769px) {
    padding: ${({ theme }) => theme.layout.tabletPadding};
    max-width: 95%;
  }
`;
export { ResponsiveNavBar, NavLink };
