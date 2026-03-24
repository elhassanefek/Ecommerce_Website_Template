import CheckoutForm from "./CheckoutForm";
import styled from "styled-components";

const Container = styled.div`
  max-width: 1100px;
  margin: 2rem auto;
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  background: ${({ theme }) => theme.colors.background};
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 1rem;
    margin-right: 2rem;
  }
`;

const ProductSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`;

const ProductImage = styled.img`
  width: 100%;
  max-height: 400px;
  object-fit: contain;
  border-radius: 12px;
  background: ${({ theme }) => theme.cards.default.backgroundColor};

  padding: 1rem;
`;

const ProductName = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

const ProductPrice = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};
`;

const ProductDescription = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text};
`;

function BuySingleProduct({ product }) {
  if (!product) return null;
  const { name, price, description, image } = product;

  return (
    <Container>
      {/* LEFT: Product details */}
      <ProductSection>
        <ProductImage src={image} alt={name} />
        <ProductName>{name}</ProductName>
        <ProductPrice>${price}</ProductPrice>
        <ProductDescription>{description}</ProductDescription>
      </ProductSection>

      {/* RIGHT: Checkout form */}
      <CheckoutForm product={product} />
    </Container>
  );
}

export default BuySingleProduct;
