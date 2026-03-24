import styled from "styled-components";

const Card = styled.div`
  background: ${({ theme, $variant }) =>
    $variant === "highlighted"
      ? theme.cards.highlighted.backgroundColor
      : theme.cards.default.backgroundColor};

  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.body};
  padding: 1rem;

  border-radius: ${({ theme, $variant }) =>
    $variant === "highlighted"
      ? theme.cards.highlighted.borderRadius
      : theme.cards.default.borderRadius};

  box-shadow: ${({ theme, $variant }) =>
    $variant === "highlighted"
      ? theme.cards.highlighted.shadow
      : theme.cards.default.shadow};
`;

Card.defaultProps = {
  $variant: "default",
};

const StyledCard = styled(Card)`
  @media (max-width: 600px) {
    padding: 1rem;
    margin-left: 0.5rem;
    margin-right: 0.5rem;
    max-width: 100%;
  }
`;

export default StyledCard;
