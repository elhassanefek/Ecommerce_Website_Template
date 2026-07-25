import { useAdminProducts } from "../../features/dashboard/hooks/useAdminProducts";
import { useDeleteProduct } from "../../features/dashboard/hooks/useDeleteProduct";
import { Link } from "react-router-dom";
import styled from "styled-components";
import Spinner from "../../ui/Spinner";
import Button from "../../ui/Button";

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const Title = styled.h1`
  color: ${({ theme }) => theme.colors.text};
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
  grid-template-columns: 60px 2fr 1fr 1fr 1fr 150px;
  padding: 0.75rem 1rem;
  align-items: center;
  border-bottom: 1px solid #eee;
  font-size: 0.9rem;

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr 120px;
  }
`;

const HeaderRow = styled(Row)`
  font-weight: 600;
  background: ${({ theme }) => theme.cards.highlighted.backgroundColor};
  font-size: 0.85rem;
  text-transform: uppercase;
  opacity: 0.7;
`;

const Img = styled.img`
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: 4px;
`;

const Badge = styled.span`
  display: inline-block;
  padding: 0.15rem 0.5rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${({ $active }) => ($active ? "#34d399" : "#f87171")};
  color: #fff;
`;

const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const EmptyMsg = styled.p`
  text-align: center;
  padding: 3rem;
  opacity: 0.6;
`;

function Products() {
  const { products, isLoading } = useAdminProducts();
  const { deleteProduct, isDeleting } = useDeleteProduct();

  if (isLoading) return <Spinner />;

  return (
    <>
      <Header>
        <Title>Products</Title>
        <Link to="/dashboard/products/new">
          <Button $variation="primary" $size="small">
            + Add Product
          </Button>
        </Link>
      </Header>
      {!products.length ? (
        <EmptyMsg>No products found.</EmptyMsg>
      ) : (
        <Table>
          <HeaderRow>
            <span></span>
            <span>Name</span>
            <span>Category</span>
            <span>Price</span>
            <span>Stock</span>
            <span>Actions</span>
          </HeaderRow>
          {products.map((p) => (
            <Row key={p.id}>
              {p.image ? (
                <Img src={p.image} alt={p.title} />
              ) : (
                <div />
              )}
              <span>{p.title}</span>
              <span>{p.category}</span>
              <span>${p.price}</span>
              <span>{p.stock}</span>
              <Actions>
                <Badge $active={p.isActive}>
                  {p.isActive ? "Active" : "Inactive"}
                </Badge>
                <Button
                  $variation="danger"
                  $size="small"
                  onClick={() => deleteProduct(p.id)}
                  disabled={isDeleting}
                >
                  Delete
                </Button>
              </Actions>
            </Row>
          ))}
        </Table>
      )}
    </>
  );
}

export default Products;
