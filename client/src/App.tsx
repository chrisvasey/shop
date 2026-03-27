import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import CartSidebar from "./components/CartSidebar";
import ShopPage from "./pages/ShopPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import AdminPage from "./pages/AdminPage";

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Admin has its own layout */}
            <Route path="/admin" element={<AdminPage />} />

            {/* Store layout */}
            <Route
              path="*"
              element={
                <>
                  <Navbar />
                  <CartSidebar />
                  <main>
                    <Routes>
                      <Route path="/" element={<ShopPage />} />
                      <Route path="/products/:id" element={<ProductDetailPage />} />
                      <Route path="/checkout" element={<CheckoutPage />} />
                      <Route path="/order-confirmation/:id" element={<OrderConfirmationPage />} />
                    </Routes>
                  </main>
                </>
              }
            />
          </Routes>
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
