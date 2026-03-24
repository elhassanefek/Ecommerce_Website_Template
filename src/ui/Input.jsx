import styled from "styled-components";

const Input = styled.input`
  border: 1px solid ${({ theme }) => theme.colors.primary};
  background-color: ${({ theme }) => theme.cards.default.backgroundColor};
  border-radius: ${({ theme }) => theme.settings.borderRadius};
  padding: 0.8rem 1.2rem;
  box-shadow: ${({ theme }) =>
    theme.settings.shadow ? "0 2px 6px rgba(0,0,0,0.15)" : "none"};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.typography.p.fontSize};
  color: ${({ theme }) => theme.colors.text};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: ${({ theme }) =>
      theme.settings.shadow ? "0 2px 8px rgba(100,108,255,0.3)" : "none"};
  }
`;

export default Input;
