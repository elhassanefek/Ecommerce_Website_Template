import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ui/ProtectedRoute";
import ThemeProvider from "./ui/ThemeProvider";
import ErrorBoundary from "./ui/ErrorBoundary";
import Spinner from "./ui/Spinner";

import { GlobalStyle } from "./style/GlobalStyles";

const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const Cart = lazy(() => import("./pages/Cart"));
const Orders = lazy(() => import("./pages/Orders"));
const OrderView = lazy(() => import("./pages/OrderView"));
const Checkout = lazy(() => import("./pages/Checkout"));
const CheckoutSingleProduct = lazy(() => import("./pages/CheckoutSingleProduct"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <GlobalStyle />
        <QueryClientProvider client={queryClient}>
          <ReactQueryDevtools initialIsOpen={false} />
          <BrowserRouter>
            <Suspense fallback={<Spinner />}>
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
            </Suspense>
          </BrowserRouter>
        </QueryClientProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
