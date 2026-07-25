import styled from "styled-components";

const Card = styled.div`
  background: ${({ theme }) => theme.cards.default.backgroundColor};
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: ${({ theme }) =>
    theme.settings.shadow ? "0 2px 6px rgba(0,0,0,0.08)" : "none"};
`;

const Label = styled.p`
  font-size: 0.85rem;
  opacity: 0.6;
  margin-bottom: 0.5rem;
`;

const Value = styled.p`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

function StatsCard({ label, value }) {
  return (
    <Card>
      <Label>{label}</Label>
      <Value>{value}</Value>
    </Card>
  );
}

export default StatsCard;
