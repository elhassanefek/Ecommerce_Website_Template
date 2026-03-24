import styled from "styled-components";

const StyledFormRow = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 10rem 1fr 1.5fr;
  gap: ${({ theme }) => theme.layout.gap};

  padding: ${({ theme }) => parseFloat(theme.layout.gap) / 2}rem 0;

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  /* Removed border-bottom between rows */

  &:has(button) {
    display: flex;
    justify-content: flex-end;
    gap: ${({ theme }) => theme.layout.gap};
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.layout.gap};
    padding: ${({ theme }) => parseFloat(theme.layout.gap) / 2}rem 0;

    &:has(button) {
      flex-direction: column;
      align-items: stretch;
      justify-content: flex-end;
      gap: ${({ theme }) => theme.layout.gap};
    }
  }
`;

const Label = styled.label`
  font-weight: 500;
  font-family: ${({ theme }) => theme.fonts.body};
`;

const Error = styled.span`
  font-size: ${({ theme }) => theme.typography.p.fontSize};
  color: ${({ theme }) => "#e63946"}; /* or extend theme.colors.danger */
  font-family: ${({ theme }) => theme.fonts.body};
`;

function FormRow({ label, error, children }) {
  return (
    <StyledFormRow>
      {label && <Label htmlFor={children.props.id}>{label}</Label>}
      {children}
      {error && <Error>{error}</Error>}
    </StyledFormRow>
  );
}

export default FormRow;
