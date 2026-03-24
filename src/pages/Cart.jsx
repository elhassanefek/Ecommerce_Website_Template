import { useSelector } from "react-redux";

import CartEmpty from "../features/cart/components/CartEmpty";
import CartItem from "../features/cart/components/CartItem";
import CartSummary from "../features/cart/components/CartSummary";
import styled from "styled-components";

const Container = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 1rem;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 1rem;
`;

const CartLayout = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Cart = () => {
  const state = useSelector((state) => state.cart.items);

  let subtotal = state.reduce((acc, item) => acc + item.price * item.qty, 0);
  let shipping = 30;
  let totalItems = state.reduce((acc, item) => acc + item.qty, 0);

  return (
    <>
      <Container>
        <Title>Cart</Title>
        {state.length === 0 ? (
          <CartEmpty />
        ) : (
          <CartLayout>
            <div>
              {state.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            <CartSummary
              subtotal={subtotal}
              shipping={shipping}
              totalItems={totalItems}
            />
          </CartLayout>
        )}
      </Container>
    </>
  );
};

export default Cart;
