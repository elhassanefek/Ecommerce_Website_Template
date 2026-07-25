import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useLogout } from "../features/auth/hooks/useLogout";

const StyledHeaderMenu = styled.ul`
  display: flex;
  gap: 0.4rem;
  list-style: none;
  margin: 0;
  padding: 0;
  align-items: center;
`;

const NavBtn = styled.button`
  background: none;
  border: none;
  padding: 0.5rem 0.8rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.text};
  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ theme }) =>
      theme.cards.highlighted.backgroundColor};
  }
`;

function HeaderMenu() {
  const navigate = useNavigate();
  const { logout: logoutUser } = useLogout();
  const { user, isGuest } = useSelector((state) => state.auth);
  const isLoggedIn = user && !isGuest;

  return (
    <StyledHeaderMenu>
      <li>
        <NavBtn onClick={() => navigate("/order-history")}>Orders</NavBtn>
      </li>
      {isLoggedIn ? (
        <li>
          <NavBtn onClick={() => logoutUser()}>Logout</NavBtn>
        </li>
      ) : (
        <li>
          <NavBtn onClick={() => navigate("/login")}>Login</NavBtn>
        </li>
      )}
    </StyledHeaderMenu>
  );
}

export default HeaderMenu;
