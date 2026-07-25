import styled from "styled-components";
import StatsCard from "../../features/dashboard/components/StatsCard";
import { useDashboardStats } from "../../features/dashboard/hooks/useDashboardStats";
import { useAdminProducts } from "../../features/dashboard/hooks/useAdminProducts";
import Spinner from "../../ui/Spinner";

const Title = styled.h1`
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
`;

function Dashboard() {
  const { revenue, orderCounts, isLoading } = useDashboardStats();
  const { products } = useAdminProducts();

  if (isLoading) return <Spinner />;

  return (
    <>
      <Title>Dashboard</Title>
      <Grid>
        <StatsCard label="Total Products" value={products.length || 0} />
        <StatsCard
          label="Total Revenue"
          value={`$${revenue?.totalRevenue?.toLocaleString() || "0"}`}
        />
        <StatsCard
          label="Paid Orders"
          value={revenue?.paidOrdersCount || 0}
        />
        <StatsCard
          label="Total Orders"
          value={orderCounts?.total || 0}
        />
        <StatsCard
          label="Processing"
          value={orderCounts?.breakdown?.processing || 0}
        />
        <StatsCard
          label="Delivered"
          value={orderCounts?.breakdown?.delivered || 0}
        />
      </Grid>
    </>
  );
}

export default Dashboard;
