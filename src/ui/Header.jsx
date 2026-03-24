import styled from "styled-components";
import HeaderMenu from "./HeaderMenu";
import UserAvatar from "../features/auth/userAvatar";
import { useUser } from "../features/auth/useUser";

const StyledHeader = styled.header`
  background-color: ${({ theme }) => theme.cards.default.backgroundColor};
  padding: ${({ theme }) => theme.layout.padding};
  border-bottom: 1px solid ${({ theme }) => theme.colors.primary};

  display: flex;
  gap: ${({ theme }) => theme.layout.gap};
  align-items: center;
  justify-content: flex-end;
`;

function Header() {
  const { user } = useUser();
  return (
    <StyledHeader>
      <UserAvatar key={user?.avatar || user?.name || Date.now()} />
      <HeaderMenu />
    </StyledHeader>
  );
}

export default Header;
