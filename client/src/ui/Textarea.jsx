import styled from "styled-components";

const Textarea = styled.textarea`
  padding: 0.8rem 1.2rem;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.settings.borderRadius};
  background-color: ${({ theme }) => theme.cards.default.backgroundColor};
  box-shadow: ${({ theme }) =>
    theme.settings.shadow ? "0 2px 6px rgba(0,0,0,0.1)" : "none"};
  width: 100%;
  height: 8rem;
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

export default Textarea;
