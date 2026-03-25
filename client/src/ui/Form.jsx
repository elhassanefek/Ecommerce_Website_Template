import styled, { css } from "styled-components";

const Form = styled.form`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.typography.p.fontSize};
  overflow: hidden;
  margin-top: 4rem;

  ${(props) =>
    props.type === "regular" &&
    css`
      padding: 2.4rem 4rem;
      background-color: ${({ theme }) => theme.cards.default.backgroundColor};
      border: 1px solid ${({ theme }) => theme.colors.primary};
      border-radius: ${({ theme }) => theme.settings.borderRadius};
    `}

  ${(props) =>
    props.type === "modal" &&
    css`
      width: 80rem;
      background-color: ${({ theme }) =>
        theme.cards.highlighted.backgroundColor};
      border-radius: ${({ theme }) => theme.cards.highlighted.borderRadius};
      border: 1px solid ${({ theme }) => theme.colors.primary};
    `}
`;

Form.defaultProps = {
  type: "regular",
};

export default Form;
