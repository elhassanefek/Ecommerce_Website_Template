import styled from "styled-components";
import { useSelector } from "react-redux";

const StyledAvatar = styled.div`
  display: flex;
  gap: 0.8rem;
  align-items: center;
  font-weight: 500;
  font-family: ${({ theme }) => theme.fonts.body};
  color: ${({ theme }) => theme.colors.text};
`;

const Avatar = styled.img`
  display: block;
  width: 3.6rem;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 50%;
  outline: 2px solid ${({ theme }) => theme.colors.primary};
`;

function UserAvatar() {
  const { user } = useSelector((state) => state.auth);

  if (!user) return null;

  return (
    <StyledAvatar>
      {user.photo && <Avatar src={user.photo} alt={user.name} />}
      <span>{user.name}</span>
    </StyledAvatar>
  );
}

export default UserAvatar;
