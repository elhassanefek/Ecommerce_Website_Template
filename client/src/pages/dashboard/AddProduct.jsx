import { useState } from "react";
import { useCreateProduct } from "../../features/dashboard/hooks/useCreateProduct";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import Button from "../../ui/Button";

const Title = styled.h1`
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 700px;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

const Label = styled.label`
  font-weight: 600;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Input = styled.input`
  padding: 0.65rem 0.85rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 0.95rem;
  background: ${({ theme }) => theme.cards.default.backgroundColor};
  color: ${({ theme }) => theme.colors.text};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Textarea = styled.textarea`
  padding: 0.65rem 0.85rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 0.95rem;
  min-height: 100px;
  resize: vertical;
  background: ${({ theme }) => theme.cards.default.backgroundColor};
  color: ${({ theme }) => theme.colors.text};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const ErrorText = styled.span`
  color: red;
  font-size: 0.85rem;
`;

const SuccessMsg = styled.p`
  color: #166534;
  background: #f0fdf4;
  border: 1px solid #86efac;
  padding: 0.75rem;
  border-radius: 6px;
  text-align: center;
`;

function AddProduct() {
  const navigate = useNavigate();
  const { createProduct, isCreating } = useCreateProduct();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [images, setImages] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.target);
    if (images.length > 0) {
      images.forEach((file) => fd.append("images", file));
    }
    const name = fd.get("name");
    const basePrice = fd.get("basePrice");
    if (!name || !basePrice) {
      setError("Name and price are required.");
      return;
    }
    createProduct(fd, {
      onSuccess: () => {
        setSuccess(true);
        setTimeout(() => navigate("/dashboard/products"), 1000);
      },
      onError: (err) => setError(err.message || "Failed to create product."),
    });
  }

  return (
    <>
      <Title>Add New Product</Title>
      {error && <ErrorText>{error}</ErrorText>}
      {success && <SuccessMsg>Product created! Redirecting...</SuccessMsg>}
      <Form onSubmit={handleSubmit}>
        <Field>
          <Label>Product Name *</Label>
          <Input name="name" required />
        </Field>
        <Row>
          <Field>
            <Label>Base Price *</Label>
            <Input name="basePrice" type="number" min="0" step="0.01" required />
          </Field>
          <Field>
            <Label>Stock</Label>
            <Input name="stock" type="number" min="0" defaultValue="0" />
          </Field>
        </Row>
        <Row>
          <Field>
            <Label>Category *</Label>
            <Input name="category" required />
          </Field>
          <Field>
            <Label>Brand</Label>
            <Input name="brand" />
          </Field>
        </Row>
        <Field>
          <Label>Description</Label>
          <Textarea name="description" />
        </Field>
        <Field>
          <Label>Short Description</Label>
          <Input name="shortDescription" />
        </Field>
        <Field>
          <Label>Tags (comma separated)</Label>
          <Input name="tags" placeholder="e.g. electronics, sale" />
        </Field>
        <Field>
          <Label>Product Images</Label>
          <Input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setImages(Array.from(e.target.files))}
          />
        </Field>
        <div>
          <Button type="submit" $variation="primary" disabled={isCreating}>
            {isCreating ? "Creating..." : "Create Product"}
          </Button>
          <Button
            type="button"
            $variation="secondary"
            onClick={() => navigate("/dashboard/products")}
          >
            Cancel
          </Button>
        </div>
      </Form>
    </>
  );
}

export default AddProduct;
