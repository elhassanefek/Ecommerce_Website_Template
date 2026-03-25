import styled, { css } from "styled-components";

const sizes = {
  small: css`
    font-size: 1.2rem;
    padding: 0.4rem 0.8rem;
    text-transform: uppercase;
    font-weight: 600;
    text-align: center;
  `,
  medium: css`
    font-size: 1.4rem;
    padding: 1.2rem 1.6rem;
    font-weight: 500;
  `,
  large: css`
    font-size: 1.6rem;
    padding: 1.2rem 2.4rem;
    font-weight: 500;
  `,
};

const variations = {
  primary: css`
    background-color: ${({ theme }) => theme.buttons.primary.backgroundColor};
    color: ${({ theme }) => theme.buttons.primary.textColor};
    border-radius: ${({ theme }) => theme.buttons.primary.borderRadius};

    &:hover {
      background-color: ${({ theme }) => theme.buttons.primary.hoverBackground};
    }
  `,
  secondary: css`
    background-color: ${({ theme }) => theme.buttons.secondary.backgroundColor};
    color: ${({ theme }) => theme.buttons.secondary.textColor};
    border-radius: ${({ theme }) => theme.buttons.secondary.borderRadius};
    border: 1px solid ${({ theme }) => theme.colors.primary};

    &:hover {
      background-color: ${({ theme }) =>
        theme.buttons.secondary.hoverBackground};
    }
  `,
  danger: css`
    background-color: #e63946; /* you can add a danger config later in theme */
    color: #fff;

    &:hover {
      background-color: #d62828;
    }
  `,
};

const Button = styled.button`
  border: none;
  cursor: pointer;
  box-shadow: ${({ theme }) =>
    theme.settings.shadow ? "0 2px 6px rgba(0,0,0,0.15)" : "none"};
  transition: all 0.2s ease;

  ${(props) => sizes[props.$size]}
  ${(props) => variations[props.$variation]}
  margin: 0.5rem;
`;

Button.defaultProps = {
  $variation: "primary",
  $size: "medium",
};

export default Button;
