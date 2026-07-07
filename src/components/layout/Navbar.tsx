import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  Sun,
  Moon,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useTheme } from "../../context/ThemeContext";
import { PRODUCTS } from "../../data/products";
import type { Product } from "../../data/products";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onMobileMenuOpen: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMobileMenuOpen }) => {
  const { cartItemsCount, setIsCartOpen } = useCart();
  const { wishlist } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);

  // Watch scroll positioning
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter search results
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }
    const filtered = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(filtered.slice(0, 5));
  }, [searchQuery]);

  // Close search overlay on route change
  useEffect(() => {
    setIsSearchOpen(false);
    setSearchQuery("");
  }, [location]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 border-b ${
          isScrolled
            ? "glass py-4 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] border-dark-border"
            : "bg-transparent py-6 border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="font-display font-bold text-2xl tracking-widest text-gradient-silver hover:opacity-90 transition-opacity flex items-center gap-1.5"
          >
            ALPHA
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse-subtle" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium relative py-1 transition-colors hover:text-indigo-400 ${
                    isActive ? "text-indigo-400" : "text-dark-muted"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLink"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-500 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-dark-muted hover:text-indigo-400 rounded-full hover:bg-white/5 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="p-2 text-dark-muted hover:text-pink-500 rounded-full hover:bg-white/5 transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-pink-500 shadow-md shadow-pink-500/50" />
              )}
            </Link>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-dark-muted hover:text-indigo-400 rounded-full hover:bg-white/5 transition-colors relative"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={cartItemsCount}
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-indigo-600 text-[10px] font-bold text-white flex items-center justify-center border border-dark-bg"
                >
                  {cartItemsCount}
                </motion.span>
              )}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-dark-muted hover:text-amber-500 rounded-full hover:bg-white/5 transition-colors hidden sm:block"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Mobile Menu Icon */}
            <button
              onClick={onMobileMenuOpen}
              className="p-2 text-dark-muted hover:text-indigo-400 rounded-full hover:bg-white/5 transition-colors md:hidden"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-[100] flex flex-col justify-start">
            {/* Overlay backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
            />

            {/* Search Input Container */}
            <motion.div
              className="relative w-full max-w-3xl mx-auto px-6 pt-24 pb-8 flex flex-col z-[101]"
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            >
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <h3 className="font-display text-gradient-silver text-sm uppercase tracking-wider font-semibold">
                  Search catalog
                </h3>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 text-dark-muted hover:text-white rounded-full hover:bg-white/5 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSearchSubmit} className="mt-8 relative">
                <input
                  type="text"
                  placeholder="Search products, setup items, audio gear..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4.5 px-6 pl-14 text-lg text-white placeholder-white/30 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all font-sans"
                  autoFocus
                />
                <Search className="w-6 h-6 text-white/30 absolute left-5 top-5" />
              </form>

              {/* Live Search Suggestions */}
              <div className="mt-6">
                {searchQuery.trim() === "" ? (
                  <div className="space-y-4">
                    <p className="text-xs text-dark-muted uppercase tracking-wider font-semibold">
                      Trending Searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["ANC Headphones", "Mechanical Keyboard", "Titanium Watch", "Desk Setup"].map(
                        (term) => (
                          <button
                            key={term}
                            onClick={() => setSearchQuery(term)}
                            className="flex items-center gap-1.5 px-4 py-2 bg-white/5 border border-white/5 hover:border-indigo-500/30 hover:bg-indigo-500/5 text-dark-text rounded-full text-xs transition-all duration-200"
                          >
                            <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
                            {term}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                ) : searchResults.length > 0 ? (
                  <div className="bg-white/5 border border-white/5 rounded-2xl p-4 divide-y divide-white/5">
                    {searchResults.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        className="flex items-center gap-4 py-3 first:pt-0 last:pb-0 group transition-all"
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-black/20 border border-white/5 flex-shrink-0">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors truncate">
                            {product.name}
                          </h4>
                          <p className="text-xs text-dark-muted mt-0.5 capitalize">
                            {product.category}
                          </p>
                        </div>
                        <div className="text-right flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">
                            ${product.price}
                          </span>
                          <ArrowRight className="w-4 h-4 text-dark-muted group-hover:translate-x-1 group-hover:text-indigo-400 transition-all" />
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10 bg-white/5 border border-white/5 rounded-2xl">
                    <p className="text-sm text-dark-muted">
                      No products found for "{searchQuery}"
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
