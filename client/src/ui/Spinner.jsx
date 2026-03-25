import styled, { keyframes } from "styled-components";

const rotate = keyframes`
  to {
    transform: rotate(1turn);
  }
`;

const Spinner = styled.div`
  margin: ${({ theme }) => parseFloat(theme.layout.gap) * 2}rem auto;
  width: 6.4rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
        farthest-side,
        ${({ theme }) => theme.colors.primary} 94%,
        #0000
      )
      top/10px 10px no-repeat,
    conic-gradient(#0000 30%, ${({ theme }) => theme.colors.primary});
  -webkit-mask: radial-gradient(farthest-side, #0000 calc(100% - 10px), #000 0);
  animation: ${rotate} 1.5s infinite linear;
`;

export default Spinner;
