import { useParams } from "react-router-dom";

import BuySingleProduct from "../features/checkout/components/BuySingleProduct";
import { useProduct } from "../features/product/hooks/useProduct";
import Spinner from "../ui/Spinner";
function CheckoutSingleProduct() {
  const { productId } = useParams();
  const { product, isLoading, error } = useProduct(productId);

  if (isLoading) return <Spinner />;
  if (error) return <p>Failed to load product.</p>;

  return <BuySingleProduct product={product} />;
}

export default CheckoutSingleProduct;
