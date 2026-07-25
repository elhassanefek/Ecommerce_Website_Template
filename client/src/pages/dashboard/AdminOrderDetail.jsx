import { useParams, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  adminGetOrder,
  adminUpdateOrderStatus,
  adminMarkAsPaid,
  adminMarkAsDelivered,
  adminDeleteOrder,
} from "../../services/dashboardService";
import styled from "styled-components";
import Spinner from "../../ui/Spinner";
import Button from "../../ui/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
  background: ${({ theme }) => theme.cards.default.backgroundColor};
  border-radius: 8px;
  padding: 1.25rem;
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
  padding: 0.6rem 0;
  border-bottom: 1px solid #eee;
`;

const ItemImage = styled.img`
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 6px;
`;

const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 1rem;
`;

const Select = styled.select`
  padding: 0.5rem 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 0.9rem;
  background: ${({ theme }) => theme.cards.default.backgroundColor};
  color: ${({ theme }) => theme.colors.text};
`;

const StatusLabel = styled.label`
  font-weight: 600;
  margin-right: 0.5rem;
`;

const StatusRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
`;

function AdminOrderDetail() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [newStatus, setNewStatus] = useState("");

  const { data: order, isLoading } = useQuery({
    queryKey: ["adminOrder", orderId],
    queryFn: () => adminGetOrder(orderId),
  });

  const { mutate: updateStatus, isLoading: isUpdating } = useMutation({
    mutationFn: adminUpdateOrderStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminOrder", orderId] });
      queryClient.invalidateQueries({ queryKey: ["adminOrders"] });
    },
  });

  const { mutate: markPaid } = useMutation({
    mutationFn: adminMarkAsPaid,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminOrder", orderId] });
    },
  });

  const { mutate: markDelivered } = useMutation({
    mutationFn: adminMarkAsDelivered,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminOrder", orderId] });
    },
  });

  const { mutate: deleteOrder } = useMutation({
    mutationFn: adminDeleteOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminOrders"] });
      navigate("/dashboard/orders");
    },
  });

  if (isLoading) return <Spinner />;
  if (!order) return null;

  const statuses = ["processing", "confirmed", "shipped", "delivered", "cancelled"];

  return (
    <>
      <BackLink to="/dashboard/orders">&larr; Back to Orders</BackLink>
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
            <span style={{ flex: 1 }}>{item.name}</span>
            <span>Qty: {item.quantity}</span>
            <span style={{ fontWeight: 600 }}>
              ${(item.price * item.quantity).toFixed(2)}
            </span>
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
        <Row>
          <Label>Payment</Label>
          <span style={{ textTransform: "capitalize" }}>
            {order.paymentMethod}
          </span>
        </Row>
        <Row>
          <Label>Total</Label>
          <span style={{ fontWeight: 700 }}>
            ${order.totalAmount?.toFixed(2)}
          </span>
        </Row>
      </Section>

      <Section>
        <SectionTitle>Update Status</SectionTitle>
        <StatusRow>
          <StatusLabel>Set status:</StatusLabel>
          <Select
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
          >
            <option value="">Select...</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </Select>
          <Button
            $variation="primary"
            $size="small"
            disabled={!newStatus || isUpdating || newStatus === order.status}
            onClick={() =>
              updateStatus({ orderId: order._id, newStatus })
            }
          >
            {isUpdating ? "Updating..." : "Update"}
          </Button>
        </StatusRow>
      </Section>

      <Actions>
        {!order.isPaid && order.paymentMethod !== "cash" && (
          <Button $variation="secondary" $size="small" onClick={() => markPaid(order._id)}>
            Mark as Paid
          </Button>
        )}
        {!order.isDelivered && (
          <Button
            $variation="secondary"
            $size="small"
            onClick={() => markDelivered(order._id)}
          >
            Mark as Delivered
          </Button>
        )}
        <Button
          $variation="danger"
          $size="small"
          onClick={() => deleteOrder(order._id)}
        >
          Delete Order
        </Button>
      </Actions>
    </>
  );
}

export default AdminOrderDetail;
