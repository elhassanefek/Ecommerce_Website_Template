import { useDispatch } from "react-redux";
import { incrementItem, decrementItem } from "../cartSlice";
import styled from "styled-components";

const ItemWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid #eee;
`;

const ItemImage = styled.img`
  width: 100px;
  height: 75px;
  object-fit: cover;
  border-radius: 6px;
  margin-right: 1rem;
`;

const ItemInfo = styled.div`
  flex: 2;
`;

const Title = styled.p`
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Button = styled.button`
  background: ${({ theme }) => theme.buttons.primary.backgroundColor};
  border: 1px solid #333;
  padding: 0.4rem 0.8rem;
  cursor: pointer;
  border-radius: 4px;

  &:hover {
    background: ${({ theme }) => theme.buttons.primary.hoverBackground};
    color: white;
  }
`;

const Price = styled.p`
  margin-top: 0.5rem;
`;

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <ItemWrapper>
      <ItemImage src={item.image} alt={item.title} />
      <ItemInfo>
        <Title>{item.title}</Title>
        <QuantityControls>
          <Button onClick={() => dispatch(incrementItem(item.id))}>-</Button>
          <span>{item.qty}</span>
          <Button onClick={() => dispatch(decrementItem(item.id))}>+</Button>
        </QuantityControls>
        <Price>
          {item.qty} x ${item.price}
        </Price>
      </ItemInfo>
    </ItemWrapper>
  );
};

export default CartItem;
