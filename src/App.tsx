import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Notification from "./components/Notification";
import { useCartNotifications } from "./hooks/useCartNotifications";
import "./styles/App.css";

const HomePage = lazy(() => import("./pages/HomePage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));
const CartPage = lazy(() => import("./pages/CartPage"));

const AppContent: React.FC = () => {
  useCartNotifications();

  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <div className="app-container">
        <Navigation />
        <Notification />
        <main className="app-main">
          <Suspense
            fallback={<div className="loading-container">Loading...</div>}
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/product/:id/details"
                element={<ProductDetailPage />}
              />
              <Route path="/cart" element={<CartPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default App;
