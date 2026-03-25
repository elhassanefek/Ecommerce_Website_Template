import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const EmptyWrapper = styled.div`
  text-align: center;
  padding: 3rem;
`;

const Message = styled.h4`
  margin-bottom: 2rem;
`;

const BackButton = styled(Link)`
  background: ${({ theme }) => theme.buttons.primary.backgroundColor};
  border: 1px solid #333;
  padding: 0.6rem 1.2rem;
  color: ${({ theme }) => theme.buttons.primary.textColor};
  text-decoration: none;
  border-radius: 6px;

  &:hover {
    background: ${({ theme }) => theme.buttons.primary.hoverBackground};
    color: ${({ theme }) => theme.buttons.primary.textColor};
  }
`;

const CheckoutEmpty = () => (
  <EmptyWrapper>
    <Message>No items in Cart</Message>
    <BackButton to="/">← Continue Shopping</BackButton>
  </EmptyWrapper>
);

export default CheckoutEmpty;
