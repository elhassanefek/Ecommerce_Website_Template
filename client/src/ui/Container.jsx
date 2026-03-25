import styled from "styled-components";

const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.layout.padding};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.layout.gap};
`;

export default Container;
/* Add responsive styles */
Container.defaultProps = {
  theme: {
    layout: {
      maxWidth: "1200px",
      padding: "1rem",
      gap: "1.5rem",
      mobilePadding: "0.5rem",
      tabletPadding: "1rem",
    },
  },
};

const ResponsiveContainer = styled(Container)`
  @media (max-width: 768px) {
    padding: ${({ theme }) => theme.layout.mobilePadding};
    max-width: 100%;
  }
  @media (max-width: 1024px) and (min-width: 769px) {
    padding: ${({ theme }) => theme.layout.tabletPadding};
    max-width: 95%;
  }
`;

export { ResponsiveContainer };
