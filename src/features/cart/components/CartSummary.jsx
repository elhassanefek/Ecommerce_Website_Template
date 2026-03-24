import { Link } from "react-router-dom";
import styled from "styled-components";

const SummaryWrapper = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1.5rem;
`;

const SummaryTitle = styled.h5`
  margin-bottom: 1rem;
`;

const SummaryList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 1rem 0;
`;

const SummaryItem = styled.li`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.8rem;
`;

const CheckoutButton = styled(Link)`
  display: block;
  background: ${({ theme }) => theme.buttons.primary.backgroundColor};
  color: ${({ theme }) => theme.buttons.primary.textColor};
  text-align: center;
  padding: 0.8rem;
  border-radius: 6px;
  text-decoration: none;

  &:hover {
    background: ${({ theme }) => theme.buttons.primary.hoverBackground};
    color: ${({ theme }) => theme.buttons.primary.textColor};
  }
`;

const CartSummary = ({ subtotal, shipping, totalItems }) => {
  return (
    <SummaryWrapper>
      <SummaryTitle>Order Summary</SummaryTitle>
      <SummaryList>
        <SummaryItem>
          <span>Products ({totalItems})</span>
          <span>${Math.round(subtotal)}</span>
        </SummaryItem>
        <SummaryItem>
          <span>Shipping</span>
          <span>${shipping}</span>
        </SummaryItem>
        <SummaryItem>
          <strong>Total</strong>
          <strong>${Math.round(subtotal + shipping)}</strong>
        </SummaryItem>
      </SummaryList>
      <CheckoutButton to="/checkout">Go to Checkout</CheckoutButton>
    </SummaryWrapper>
  );
};

export default CartSummary;
