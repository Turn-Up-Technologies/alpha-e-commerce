import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Trash2, Minus, Plus, ArrowRight, Ticket, Percent } from "lucide-react";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

export const Cart: React.FC = () => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    cartTotal,
    cartDiscount,
    cartSubtotal,
  } = useCart();

  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState("");
  const [promoSuccess, setPromoSuccess] = useState("");

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError("");
    setPromoSuccess("");

    if (promoCode.trim().toUpperCase() === "ALPHA2026") {
      setDiscountPercent(0.15); // 15% discount
      setPromoSuccess("Promo code applied! 15% off your order.");
    } else if (promoCode.trim() === "") {
      setPromoError("Please enter a code.");
    } else {
      setPromoError("Invalid promotional code.");
    }
  };

  const calculatedDiscount = Math.round(cartTotal * discountPercent);
  const finalTotal = cartTotal - calculatedDiscount;

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6">
      {/* Title */}
      <div className="mb-10 text-center md:text-left space-y-2">
        <h1 className="font-display font-bold text-4xl text-gradient-silver">
          Shopping Cart
        </h1>
        <p className="text-sm text-dark-muted">
          Review your selection before finalizing transaction steps.
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="h-[400px] border border-dashed border-dark-border rounded-3xl flex flex-col items-center justify-center text-center p-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
            <ShoppingCart className="w-8 h-8 text-dark-muted" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display font-medium text-dark-text">Your cart is empty</h2>
            <p className="text-xs text-dark-muted max-w-[280px] mx-auto leading-relaxed">
              Before you can checkout, you must add some designer pieces to your collection.
            </p>
          </div>
          <Link
            to="/shop"
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-full shadow-lg shadow-indigo-600/20 transition-all"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item, index) => (
              <motion.div
                key={`${item.product.id}-${item.selectedColor.name}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl border border-dark-border bg-dark-card/50 backdrop-blur-sm"
              >
                {/* Product Image */}
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-white/5 border border-dark-border/50 flex-shrink-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info & Colors */}
                <div className="flex-1 text-center sm:text-left space-y-1 min-w-0">
                  <h3 className="font-display font-semibold text-sm text-dark-text truncate">
                    {item.product.name}
                  </h3>
                  <p className="text-xs text-indigo-400 capitalize flex items-center justify-center sm:justify-start gap-1.5 font-medium">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/10"
                      style={{ backgroundColor: item.selectedColor.hex }}
                    />
                    {item.selectedColor.name}
                  </p>
                  <p className="text-xs text-dark-muted font-mono pt-1">ID: {item.product.id}</p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center border border-dark-border rounded-lg bg-black/30 overflow-hidden">
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.selectedColor.name, item.quantity - 1)
                    }
                    className="p-2 text-dark-muted hover:text-dark-text hover:bg-white/5 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3.5 font-display font-semibold text-xs text-white">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.selectedColor.name, item.quantity + 1)
                    }
                    className="p-2 text-dark-muted hover:text-dark-text hover:bg-white/5 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Subtotals & Remove button */}
                <div className="flex items-center gap-6 justify-between sm:justify-end w-full sm:w-auto">
                  <div className="text-right">
                    <span className="font-display font-semibold text-sm text-white">
                      ${item.product.price * item.quantity}
                    </span>
                    {item.product.originalPrice && (
                      <p className="text-xs text-dark-muted line-through">
                        ${item.product.originalPrice * item.quantity}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedColor.name)}
                    className="p-2 text-dark-muted hover:text-red-400 rounded-lg hover:bg-red-500/5 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Checkout & Summary panel */}
          <div className="lg:col-span-4 space-y-6">
            {/* Promo code */}
            <div className="p-6 rounded-2xl border border-dark-border bg-dark-card/50 backdrop-blur-sm space-y-4">
              <div className="flex items-center gap-2">
                <Ticket className="w-4 h-4 text-indigo-400" />
                <h3 className="font-display font-semibold text-sm text-white">Promotional Code</h3>
              </div>
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g., ALPHA2026"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-white text-zinc-950 font-semibold text-xs hover:bg-zinc-200 transition-all"
                >
                  Apply
                </button>
              </form>
              {promoError && <p className="text-[10px] text-red-400">{promoError}</p>}
              {promoSuccess && (
                <p className="text-[10px] text-green-400 flex items-center gap-1">
                  <Percent className="w-3 h-3" /> {promoSuccess}
                </p>
              )}
            </div>

            {/* Calculations Panel */}
            <div className="p-6 rounded-2xl border border-dark-border bg-dark-card/50 backdrop-blur-sm space-y-4">
              <h3 className="font-display font-semibold text-sm text-gradient-silver">Order Summary</h3>

              <div className="space-y-2.5 text-xs text-dark-muted">
                <div className="flex justify-between">
                  <span>Cart Items Value</span>
                  <span className="text-white">${cartSubtotal}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Retail discount</span>
                    <span>-${cartDiscount}</span>
                  </div>
                )}
                {calculatedDiscount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Promo Code (15%)</span>
                    <span>-${calculatedDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery service</span>
                  <span className="text-green-400 font-semibold">Free</span>
                </div>
              </div>

              <div className="border-t border-dark-border/40 pt-4 flex justify-between items-end">
                <span className="font-display font-medium text-xs text-white">Estimated Total</span>
                <span className="font-display font-bold text-xl text-white">${finalTotal}</span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/35 hover:-translate-y-0.5 active:translate-y-0 transition-all text-sm mt-4"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
