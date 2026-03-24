import styled from "styled-components";

const StyledFormRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.layout.gap};
  padding: ${({ theme }) => parseFloat(theme.layout.gap) / 2}rem 0;
`;

const Label = styled.label`
  font-weight: 500;
  font-family: ${({ theme }) => theme.fonts.body};
`;

const Error = styled.span`
  font-size: ${({ theme }) => theme.typography.p.fontSize};
  color: ${({ theme }) => "#e63946"}; /* or theme.colors.danger if added */
  font-family: ${({ theme }) => theme.fonts.body};
`;

function FormRowVertical({ label, error, children }) {
  return (
    <StyledFormRow>
      {label && <Label htmlFor={children.props.id}>{label}</Label>}
      {children}
      {error && <Error>{error}</Error>}
    </StyledFormRow>
  );
}

export default FormRowVertical;
