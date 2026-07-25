import { useParams, Link } from "react-router-dom";
import { useOrder } from "../features/order/hooks/useOrder";
import { useCancelOrder } from "../features/order/hooks/useCancelOrder";
import styled from "styled-components";
import Spinner from "../ui/Spinner";
import Button from "../ui/Button";

const Wrapper = styled.div`
  max-width: 700px;
  margin: 2rem auto;
  padding: 1rem;
`;

const BackLink = styled(Link)`
  display: inline-block;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;

const Title = styled.h1`
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Section = styled.div`
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h3`
  margin-bottom: 0.75rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.4rem 0;
  color: ${({ theme }) => theme.colors.text};
`;

const Label = styled.span`
  opacity: 0.7;
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: capitalize;
  background: ${({ $status }) => {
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
        return "#94a3b8";
    }
  }};
  color: #fff;
`;

const ItemRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid #eee;
`;

const ItemImage = styled.img`
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
`;

const ItemName = styled.span`
  flex: 1;
  font-weight: 500;
`;

const ItemQty = styled.span`
  opacity: 0.7;
`;

const ItemPrice = styled.span`
  font-weight: 600;
`;

const EmptyMsg = styled.p`
  text-align: center;
  opacity: 0.6;
  margin-top: 3rem;
`;

function OrderView() {
  const { orderId } = useParams();
  const { order, isLoading, error } = useOrder(orderId);
  const { cancel, isCancelling } = useCancelOrder();

  if (isLoading) return <Spinner />;
  if (error)
    return (
      <Wrapper>
        <EmptyMsg>{error.message || "Failed to load order."}</EmptyMsg>
      </Wrapper>
    );

  if (!order) return null;

  const canCancel =
    order.status === "processing" || order.status === "confirmed";

  return (
    <Wrapper>
      <BackLink to="/order-history">&larr; Back to Orders</BackLink>
      <Title>Order #{order._id.slice(-8).toUpperCase()}</Title>

      <Section>
        <SectionTitle>Status</SectionTitle>
        <Row>
          <Label>Current Status</Label>
          <StatusBadge $status={order.status}>{order.status}</StatusBadge>
        </Row>
        <Row>
          <Label>Placed on</Label>
          <span>{new Date(order.createdAt).toLocaleString()}</span>
        </Row>
        {order.isPaid && (
          <Row>
            <Label>Paid on</Label>
            <span>{new Date(order.paidAt).toLocaleString()}</span>
          </Row>
        )}
        {order.isDelivered && (
          <Row>
            <Label>Delivered on</Label>
            <span>{new Date(order.deliveredAt).toLocaleString()}</span>
          </Row>
        )}
      </Section>

      <Section>
        <SectionTitle>Items</SectionTitle>
        {order.orderItems?.map((item, i) => (
          <ItemRow key={i}>
            {item.image && <ItemImage src={item.image} alt={item.name} />}
            <ItemName>{item.name}</ItemName>
            <ItemQty>Qty: {item.quantity}</ItemQty>
            <ItemPrice>${(item.price * item.quantity).toFixed(2)}</ItemPrice>
          </ItemRow>
        ))}
      </Section>

      <Section>
        <SectionTitle>Shipping</SectionTitle>
        {order.shippingAddress && (
          <>
            <Row>
              <Label>Name</Label>
              <span>{order.shippingAddress.fullName}</span>
            </Row>
            <Row>
              <Label>Phone</Label>
              <span>{order.shippingAddress.phone}</span>
            </Row>
            <Row>
              <Label>Address</Label>
              <span>
                {order.shippingAddress.street}, {order.shippingAddress.city},{" "}
                {order.shippingAddress.country}{" "}
                {order.shippingAddress.postalCode}
              </span>
            </Row>
          </>
        )}
      </Section>

      <Section>
        <SectionTitle>Payment</SectionTitle>
        <Row>
          <Label>Method</Label>
          <span style={{ textTransform: "capitalize" }}>
            {order.paymentMethod}
          </span>
        </Row>
        <Row>
          <Label>Total</Label>
          <span style={{ fontWeight: 700 }}>${order.totalAmount?.toFixed(2)}</span>
        </Row>
      </Section>

      {canCancel && (
        <Button
          $variation="danger"
          $size="small"
          onClick={() => cancel(order._id)}
          disabled={isCancelling}
        >
          {isCancelling ? "Cancelling..." : "Cancel Order"}
        </Button>
      )}
    </Wrapper>
  );
}

export default OrderView;
