import React, { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "../data/products";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: { name: string; hex: string };
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, color: { name: string; hex: string }) => void;
  removeFromCart: (productId: string, colorName: string) => void;
  updateQuantity: (productId: string, colorName: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemsCount: number;
  cartDiscount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("alpha-cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("alpha-cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product, quantity: number, color: { name: string; hex: string }) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedColor.name === color.name
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [...prev, { product, quantity, selectedColor: color }];
    });
    // Auto-open cart drawer on additions
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, colorName: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedColor.name === colorName))
    );
  };

  const updateQuantity = (productId: string, colorName: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, colorName);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedColor.name === colorName
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const cartDiscount = cart.reduce((acc, item) => {
    if (item.product.originalPrice) {
      const diff = item.product.originalPrice - item.product.price;
      return acc + diff * item.quantity;
    }
    return acc;
  }, 0);
  const cartTotal = cartSubtotal; // The prices inside the mock data are already discounted, so cartSubtotal is what the user pays.
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <ThemeContextWorkaround>
      <CartContext.Provider
        value={{
          cart,
          addToCart,
          removeFromCart,
          updateQuantity,
          clearCart,
          cartTotal,
          cartItemsCount,
          cartDiscount,
          cartSubtotal,
          isCartOpen,
          setIsCartOpen,
        }}
      >
        {children}
      </CartContext.Provider>
    </ThemeContextWorkaround>
  );
};

// Workaround element to avoid nesting bugs
const ThemeContextWorkaround: React.FC<{ children: React.ReactNode }> = ({ children }) => <>{children}</>;

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
