import { useOrders } from "../features/order/hooks/useOrders";
import { Link } from "react-router-dom";
import styled from "styled-components";
import Spinner from "../ui/Spinner";

const Wrapper = styled.div`
  max-width: 900px;
  margin: 2rem auto;
  padding: 1rem;
`;

const Title = styled.h1`
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const OrderCard = styled(Link)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  background: ${({ theme }) => theme.cards.default.backgroundColor};
  box-shadow: ${({ theme }) =>
    theme.settings.shadow ? "0 2px 6px rgba(0,0,0,0.08)" : "none"};
  text-decoration: none;
  color: ${({ theme }) => theme.colors.text};
  transition: transform 0.15s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const OrderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

const OrderId = styled.span`
  font-weight: 600;
  font-size: 0.95rem;
`;

const OrderDate = styled.span`
  font-size: 0.85rem;
  opacity: 0.6;
`;

const OrderRight = styled.div`
  text-align: right;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

const OrderTotal = styled.span`
  font-weight: 600;
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
  background: ${({ $status, theme }) => {
    switch ($status) {
      case "processing":
        return "#fbbf24";
      case "confirmed":
        return "#60a5fa";
      case "shipped":
        return "#818cf8";
      case "delivered":
        return "#34d399";
      case "cancelled":
        return "#f87171";
      default:
        return theme.colors.primary;
    }
  }};
  color: #fff;
`;

const EmptyMsg = styled.p`
  text-align: center;
  opacity: 0.6;
  margin-top: 3rem;
`;

function Orders() {
  const { orders, isLoading, error } = useOrders();

  if (isLoading) return <Spinner />;
  if (error)
    return (
      <Wrapper>
        <EmptyMsg>{error.message || "Failed to load orders."}</EmptyMsg>
      </Wrapper>
    );

  return (
    <Wrapper>
      <Title>My Orders</Title>
      {!orders || orders.length === 0 ? (
        <EmptyMsg>No orders yet.</EmptyMsg>
      ) : (
        orders.map((order) => (
          <OrderCard key={order._id} to={`/order-history/${order._id}`}>
            <OrderInfo>
              <OrderId>Order #{order._id.slice(-8).toUpperCase()}</OrderId>
              <OrderDate>
                {new Date(order.createdAt).toLocaleDateString()}
              </OrderDate>
            </OrderInfo>
            <OrderRight>
              <OrderTotal>${order.totalAmount?.toFixed(2)}</OrderTotal>
              <StatusBadge $status={order.status}>{order.status}</StatusBadge>
            </OrderRight>
          </OrderCard>
        ))
      )}
    </Wrapper>
  );
}

export default Orders;
