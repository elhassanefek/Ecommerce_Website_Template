import { useParams } from "react-router-dom";

import BuySingleProduct from "../features/checkout/components/BuySingleProduct";
import { useProducts } from "../features/product/hooks/useProducts";
import Spinner from "../ui/Spinner";
function CheckoutSingleProduct() {
  const { productId } = useParams();

  const { products, isLoading, error } = useProducts();
  if (isLoading) return <Spinner />;
  if (error) return <p>error</p>;
  const product = products.find((prod) => prod.id === Number(productId));

  return <BuySingleProduct product={product} />;
}

export default CheckoutSingleProduct;
