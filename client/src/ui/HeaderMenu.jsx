import styled from "styled-components";
import { HiOutlineUser } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

const StyledHeaderMenu = styled.ul`
  display: flex;
  gap: 0.4rem;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const MenuButton = styled.button`
  background: none;
  border: none;
  padding: 0.6rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ theme }) =>
      theme.cards.highlighted.backgroundColor};
  }

  & svg {
    width: 2.2rem;
    height: 2.2rem;
    color: ${({ theme }) => theme.colors.text};
  }
`;

function HeaderMenu() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  return (
    <StyledHeaderMenu>
      <li>
        <MenuButton onClick={() => navigate("/order-history")}>
          <HiOutlineUser />
        </MenuButton>
      </li>
      {user && (
        <li>
          <MenuButton onClick={() => dispatch(logout())}>Logout</MenuButton>
        </li>
      )}
    </StyledHeaderMenu>
  );
}

export default HeaderMenu;
