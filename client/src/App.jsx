import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ui/ProtectedRoute";
import AdminRoute from "./ui/AdminRoute";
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
const CheckoutSingleProduct = lazy(
  () => import("./pages/CheckoutSingleProduct"),
);
const PageNotFound = lazy(() => import("./pages/PageNotFound"));

const DashboardLayout = lazy(
  () => import("./features/dashboard/components/DashboardLayout"),
);
const DashboardOverview = lazy(() => import("./pages/dashboard/Dashboard"));
const DashboardProducts = lazy(() => import("./pages/dashboard/Products"));
const DashboardAddProduct = lazy(() => import("./pages/dashboard/AddProduct"));
const DashboardOrders = lazy(() => import("./pages/dashboard/AdminOrders"));
const DashboardOrderDetail = lazy(
  () => import("./pages/dashboard/AdminOrderDetail"),
);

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

                <Route
                  path="dashboard"
                  element={
                    <AdminRoute>
                      <DashboardLayout />
                    </AdminRoute>
                  }
                >
                  <Route index element={<DashboardOverview />} />
                  <Route path="products" element={<DashboardProducts />} />
                  <Route
                    path="products/new"
                    element={<DashboardAddProduct />}
                  />
                  <Route path="orders" element={<DashboardOrders />} />
                  <Route
                    path="orders/:orderId"
                    element={<DashboardOrderDetail />}
                  />
                </Route>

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
