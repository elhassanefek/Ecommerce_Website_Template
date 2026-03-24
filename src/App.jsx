import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import ProtectedRoute from "./ui/ProtectedRoute";
import OrderView from "./pages/OrderView";
import Checkout from "./pages/Checkout";
import PageNotFound from "./pages/PageNotFound";
import ThemeProvider from "./ui/ThemeProvider";

import { GlobalStyle } from "./style/GlobalStyles";

import CheckoutSingleProduct from "./pages/CheckoutSingleProduct";
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

function App() {
  return (
    <ThemeProvider>
      <GlobalStyle />
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <BrowserRouter>
          <Routes>
            <Route index element={<Home />} />
            <Route path="cart" element={<Cart />} />
            <Route
              path="order-history"
              element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              }
            />
            <Route
              path="order-history/:orderId"
              element={
                <ProtectedRoute>
                  <OrderView />
                </ProtectedRoute>
              }
            />
            <Route
              path="products/:productId"
              element={<CheckoutSingleProduct />}
            />
            <Route path="checkout" element={<Checkout />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>

        {/* Toast notifications */}
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
