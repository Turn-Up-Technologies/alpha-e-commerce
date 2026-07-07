import React from "react";
import { Link, useLocation } from "react-router-dom";
import { X, Sun, Moon, ShoppingBag, Heart, Shield } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { motion, AnimatePresence } from "framer-motion";

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileSidebar: React.FC<MobileSidebarProps> = ({ isOpen, onClose }) => {
  const { theme, toggleTheme } = useTheme();
  const { cartItemsCount } = useCart();
  const { wishlist } = useWishlist();
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer Body */}
          <motion.div
            className="fixed top-0 left-0 h-full w-[280px] bg-dark-bg border-r border-dark-border z-[101] flex flex-col md:hidden"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
          >
            {/* Header */}
            <div className="p-6 border-b border-dark-border flex items-center justify-between">
              <Link
                to="/"
                onClick={onClose}
                className="font-display font-bold text-xl tracking-widest text-gradient-silver"
              >
                ALPHA
              </Link>
              <button
                onClick={onClose}
                className="p-2 text-dark-muted hover:text-dark-text rounded-full hover:bg-white/5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 px-6 py-8 space-y-4">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={onClose}
                    className={`block py-3 px-4 rounded-xl text-base font-medium transition-all ${
                      isActive
                        ? "bg-indigo-600/10 text-indigo-400 border-l-2 border-indigo-500"
                        : "text-dark-muted hover:bg-white/5 hover:text-dark-text"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Quick Actions & Footer */}
            <div className="p-6 border-t border-dark-border space-y-6 bg-black/30">
              {/* Theme Selector */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-muted">App Theme</span>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-dark-border text-dark-text bg-black/20 text-xs transition-colors"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-500" /> Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-indigo-400" /> Dark Mode
                    </>
                  )}
                </button>
              </div>

              {/* Shopping stats */}
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/wishlist"
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 p-3 bg-white/5 border border-dark-border rounded-xl text-xs text-dark-text hover:bg-white/10 transition-colors"
                >
                  <Heart className="w-4 h-4 text-pink-500" />
                  Wishlist ({wishlist.length})
                </Link>
                <Link
                  to="/cart"
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 p-3 bg-indigo-600/10 border border-indigo-500/20 rounded-xl text-xs text-indigo-400 hover:bg-indigo-600/20 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4 text-indigo-400" />
                  Cart ({cartItemsCount})
                </Link>
              </div>

              {/* Bottom tag */}
              <div className="text-[10px] text-dark-muted text-center flex items-center justify-center gap-1">
                <Shield className="w-3 h-3 text-emerald-500" /> Secure checkout & encryption active.
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
