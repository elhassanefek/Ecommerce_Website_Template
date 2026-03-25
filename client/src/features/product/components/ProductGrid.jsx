import styled from "styled-components";
import ProductItem from "./ProductItem";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(
    ${({ theme }) => theme.layout.productGrid.columns},
    1fr
  );
  row-gap: ${({ theme }) => theme.layout.productGrid.rowGap};
  column-gap: ${({ theme }) => theme.layout.productGrid.columnGap};
  margin-top: ${({ theme }) => theme.layout.gap};

  /* Responsive adjustments */
  /* Tablet */
  @media (max-width: 1024px) {
    grid-template-columns: repeat(
      ${({ theme }) => Math.max(theme.layout.productGrid.columns - 1, 2)},
      1fr
    );
  }

  /* Phone */
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export default function ProductGrid({ products }) {
  return (
    <Grid>
      {products &&
        products.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
    </Grid>
  );
}
