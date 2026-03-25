import { useSelector } from "react-redux";

import CheckoutEmpty from "../features/checkout/components/CheckoutEmpty";
import CheckoutSummary from "../features/checkout/components/CheckoutSummary";
import CheckoutForm from "../features/checkout/components/CheckoutForm";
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

const CheckoutLayout = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Checkout = () => {
  const cart = useSelector((state) => state.cart); // updated slice name

  const subtotal = cart.items.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  const shipping = 30;
  const totalItems = cart.items.reduce((acc, item) => acc + item.qty, 0);

  return (
    <>
      <Container>
        <Title>Checkout</Title>
        {cart.items.length === 0 ? (
          <CheckoutEmpty />
        ) : (
          <CheckoutLayout>
            <CheckoutForm />
            <CheckoutSummary
              subtotal={subtotal}
              shipping={shipping}
              totalItems={totalItems}
            />
          </CheckoutLayout>
        )}
      </Container>
    </>
  );
};

export default Checkout;
