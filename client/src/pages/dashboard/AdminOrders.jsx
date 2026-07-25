import { useState } from "react";
import { useAdminOrders } from "../../features/dashboard/hooks/useAdminOrders";
import { useDeleteProduct } from "../../features/dashboard/hooks/useDeleteProduct";
import { Link } from "react-router-dom";
import styled from "styled-components";
import Spinner from "../../ui/Spinner";
import Button from "../../ui/Button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminDeleteOrder } from "../../services/dashboardService";

const Title = styled.h1`
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Filters = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const FilterBtn = styled.button`
  padding: 0.4rem 0.9rem;
  border: 1px solid #ddd;
  border-radius: 20px;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.primary : theme.cards.default.backgroundColor};
  color: ${({ $active }) => ($active ? "#fff" : "inherit")};
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    opacity: 0.85;
  }
`;

const Table = styled.div`
  background: ${({ theme }) => theme.cards.default.backgroundColor};
  border-radius: 8px;
  overflow: hidden;
  box-shadow: ${({ theme }) =>
    theme.settings.shadow ? "0 2px 6px rgba(0,0,0,0.08)" : "none"};
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1.5fr 1fr 1fr 1fr 140px;
  padding: 0.75rem 1rem;
  align-items: center;
  border-bottom: 1px solid #eee;
  font-size: 0.9rem;

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr 100px;
  }
`;

const HeaderRow = styled(Row)`
  font-weight: 600;
  background: ${({ theme }) => theme.cards.highlighted.backgroundColor};
  font-size: 0.8rem;
  text-transform: uppercase;
  opacity: 0.7;
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.15rem 0.6rem;
  border-radius: 12px;
  font-size: 0.75rem;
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

const Actions = styled.div`
  display: flex;
  gap: 0.3rem;
`;

const EmptyMsg = styled.p`
  text-align: center;
  padding: 3rem;
  opacity: 0.6;
`;

const statuses = ["all", "processing", "confirmed", "shipped", "delivered", "cancelled"];

function AdminOrders() {
  const [statusFilter, setStatusFilter] = useState("all");
  const params = statusFilter !== "all" ? { status: statusFilter } : {};
  const { orders, isLoading } = useAdminOrders(params);
  const queryClient = useQueryClient();

  const { mutate: deleteOrder } = useMutation({
    mutationFn: adminDeleteOrder,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["adminOrders"] }),
  });

  if (isLoading) return <Spinner />;

  return (
    <>
      <Title>Orders</Title>
      <Filters>
        {statuses.map((s) => (
          <FilterBtn
            key={s}
            $active={statusFilter === s}
            onClick={() => setStatusFilter(s)}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </FilterBtn>
        ))}
      </Filters>
      {!orders.length ? (
        <EmptyMsg>No orders found.</EmptyMsg>
      ) : (
        <Table>
          <HeaderRow>
            <span>Order ID</span>
            <span>Customer</span>
            <span>Date</span>
            <span>Total</span>
            <span>Status</span>
            <span>Actions</span>
          </HeaderRow>
          {orders.map((o) => (
            <Row key={o._id}>
              <span>#{o._id.slice(-8).toUpperCase()}</span>
              <span>
                {o.shippingAddress?.fullName || o.guestName || "Guest"}
              </span>
              <span>{new Date(o.createdAt).toLocaleDateString()}</span>
              <span>${o.totalAmount?.toFixed(2)}</span>
              <StatusBadge $status={o.status}>{o.status}</StatusBadge>
              <Actions>
                <Link to={`/dashboard/orders/${o._id}`}>
                  <Button $variation="secondary" $size="small">
                    View
                  </Button>
                </Link>
              </Actions>
            </Row>
          ))}
        </Table>
      )}
    </>
  );
}

export default AdminOrders;
