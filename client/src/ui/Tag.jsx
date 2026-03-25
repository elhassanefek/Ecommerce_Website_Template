import styled from "styled-components";

const getColor = (theme, type, variant = "text") => {
  switch (type) {
    case "primary":
      return variant === "text"
        ? theme.colors.buttonText
        : theme.colors.primary;
    case "secondary":
      return variant === "text" ? theme.colors.primary : theme.colors.secondary;
    case "danger":
      return variant === "text" ? "#fff" : "#e63946"; // or add theme.colors.danger
    default:
      return variant === "text" ? theme.colors.text : theme.colors.primary;
  }
};

const Tag = styled.span`
  display: inline-block;
  width: fit-content;
  text-transform: uppercase;
  font-size: ${({ theme }) => "1.1rem"}; /* or theme.typography.p.fontSize */
  font-weight: 600;
  font-family: ${({ theme }) => theme.fonts.body};
  padding: 0.4rem 1.2rem;
  border-radius: 100px;

  color: ${({ theme, type }) => getColor(theme, type, "text")};
  background-color: ${({ theme, type }) => getColor(theme, type, "bg")};
`;

export default Tag;
