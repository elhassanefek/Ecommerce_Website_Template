import styled from "styled-components";

const StyledFooter = styled.footer`
  width: 100%;
  background-color: ${({ theme }) => theme.cards.highlighted.backgroundColor};
  color: ${({ theme }) => theme.colors.text};
  padding: ${({ theme }) => theme.layout.padding};
  display: grid;
  grid-template-columns: repeat(
    ${({ theme }) => theme.sections.footer.columns},
    1fr
  );
  gap: ${({ theme }) => theme.layout.gap};
  font-family: ${({ theme }) => theme.fonts.body};
`;

const FooterTitle = styled.h4`
  font-size: ${({ theme }) => theme.typography.h2.fontSize};
  font-weight: ${({ theme }) => theme.typography.h2.fontWeight};
  margin-bottom: 0.8rem;
`;

const FooterLink = styled.a`
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  font-size: ${({ theme }) => theme.typography.p.fontSize};

  &:hover {
    color: ${({ theme }) => theme.colors.linkHover};
  }
`;

export { StyledFooter, FooterTitle, FooterLink };
