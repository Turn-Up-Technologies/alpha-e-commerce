import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

// Components
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { MobileSidebar } from "./components/layout/MobileSidebar";
import { CartDrawer } from "./components/cart/CartDrawer";
import { CustomCursor } from "./components/ui/CustomCursor";

// Pages
import { Home } from "./pages/Home";
import { ProductList } from "./pages/ProductList";
import { ProductDetail } from "./pages/ProductDetail";
import { Categories } from "./pages/Categories";
import { Cart } from "./pages/Cart";
import { Wishlist } from "./pages/Wishlist";
import { Checkout } from "./pages/Checkout";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

import "./App.css";

// Helper component to scroll to top on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Loading Screen Component
const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-[#030303] flex flex-col items-center justify-center space-y-4">
      <div className="relative flex items-center justify-center">
        <h1 className="font-display font-bold text-4xl tracking-widest text-white select-none">
          ALPHA
        </h1>
        <span className="absolute -right-3 -top-1 w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
      </div>
      <div className="w-40 h-[1px] bg-white/10 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-500 w-0 animate-[loadingBar_1.8s_ease-in-out_forwards]" />
      </div>
      {/* Loading animation style definition */}
      <style>{`
        @keyframes loadingBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};

const AppContent: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const isInitialLoad = useRef(true);

  // Force redirect to Home page on fresh reload / refresh
  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      navigate("/");
    }
  }, [navigate]);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Custom Mouse Cursor */}
      <CustomCursor />

      {/* Sticky Top Header */}
      <Navbar onMobileMenuOpen={() => setIsMobileMenuOpen(true)} />

      {/* Slide-over Mobile sidebar drawer */}
      <MobileSidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      {/* Slide-over Cart drawer */}
      <CartDrawer />

      {/* Main Pages panel */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer details */}
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <WishlistProvider>
        <CartProvider>
          <Router>
            <ScrollToTop />
            <AppContent />
          </Router>
        </CartProvider>
      </WishlistProvider>
    </ThemeProvider>
  );
}

export default App;
