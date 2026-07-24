import Button from "../../../ui/Button";
import styled from "styled-components";
import StyledCard from "../../../ui/Card";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "../../cart/cartSlice";

const ProductImage = styled.img`
  width: 100%;
  height: 12rem; /* 48 in Tailwind */
  object-fit: cover;
  border-radius: ${({ theme }) =>
    theme.settings.roundedImages ? theme.settings.borderRadius : "0"};
  margin-bottom: ${({ theme }) => theme.layout.gap};
`;

const ProductName = styled.h2`
  font-size: ${({ theme }) => theme.typography.h3.fontSize};
  font-weight: ${({ theme }) => theme.typography.h3.fontWeight};
  line-height: ${({ theme }) => theme.typography.h3.lineHeight};
  text-align: center;
  margin-bottom: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const ProductPrice = styled.p`
  font-size: ${({ theme }) => theme.typography.p.fontSize};
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.7;
  margin-bottom: ${({ theme }) => theme.layout.gap};
`;
const ButtonsContainer = styled.div`
  @media (max-width: 1145px) {
    display: flex;
    justify-content: center;
  }
`;

export default function ProductItem({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <StyledCard>
      <ProductImage src={product.image} alt={product.title} />
      <ProductName>{product.title}</ProductName>
      <ProductPrice>${product.price}</ProductPrice>
      <ButtonsContainer>
        <Button
          $variation="secondary"
          $size="medium"
          onClick={() => dispatch(addItem(product))}
        >
          Add to Cart
        </Button>
        <Button
          $variation="primary"
          $size="medium"
          onClick={() => navigate(`/products/${product.id}`)}
        >
          Buy it Now
        </Button>
      </ButtonsContainer>
    </StyledCard>
  );
}
