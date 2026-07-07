import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    cartItemsCount,
  } = useCart();

  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate("/checkout");
  };

  const handleViewCart = () => {
    setIsCartOpen(false);
    navigate("/cart");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay background */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer body */}
          <motion.div
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-dark-bg border-l border-dark-border z-[101] shadow-2xl flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
          >
            {/* Header */}
            <div className="p-6 border-b border-dark-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-indigo-400" />
                <h2 className="font-display font-semibold text-lg text-gradient-silver">
                  Your Cart ({cartItemsCount})
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-dark-muted hover:text-dark-text rounded-full hover:bg-white/5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
                    <ShoppingBag className="w-8 h-8 text-dark-muted" />
                  </div>
                  <div>
                    <h3 className="font-display font-medium text-dark-text">Your cart is empty</h3>
                    <p className="text-sm text-dark-muted mt-1 max-w-[250px] mx-auto">
                      Explore our high-end tech and design pieces to fill it up.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate("/shop");
                    }}
                    className="px-6 py-2.5 rounded-full bg-indigo-600 text-white font-medium text-sm hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <motion.div
                    key={`${item.product.id}-${item.selectedColor.name}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-4 pb-6 border-b border-dark-border/50 last:border-b-0"
                  >
                    {/* Image */}
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-white/5 border border-dark-border/50 flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display font-medium text-dark-text text-sm truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-indigo-400 mt-0.5 capitalize flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-white/10"
                          style={{ backgroundColor: item.selectedColor.hex }}
                        />
                        {item.selectedColor.name}
                      </p>

                      {/* Quantities */}
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center border border-dark-border rounded-lg bg-black/30 overflow-hidden">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedColor.name,
                                item.quantity - 1
                              )
                            }
                            className="p-1.5 text-dark-muted hover:text-dark-text hover:bg-white/5 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-dark-text">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedColor.name,
                                item.quantity + 1
                              )
                            }
                            className="p-1.5 text-dark-muted hover:text-dark-text hover:bg-white/5 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedColor.name)}
                          className="text-dark-muted hover:text-red-400 p-1.5 rounded-lg hover:bg-red-500/5 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right flex-shrink-0">
                      <span className="font-display font-semibold text-dark-text text-sm">
                        ${item.product.price * item.quantity}
                      </span>
                      {item.product.originalPrice && (
                        <p className="text-xs text-dark-muted line-through mt-0.5">
                          ${item.product.originalPrice * item.quantity}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-dark-border bg-black/40 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-dark-muted">Shipping</span>
                  <span className="text-green-400 font-semibold">Free</span>
                </div>
                <div className="flex items-center justify-between border-t border-dark-border/40 pt-4">
                  <span className="font-display text-dark-text font-medium">Subtotal</span>
                  <span className="font-display font-bold text-lg text-dark-text">
                    ${cartTotal}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={handleViewCart}
                    className="py-3 rounded-xl border border-dark-border text-dark-text font-medium text-sm hover:bg-white/5 transition-all text-center"
                  >
                    View Cart
                  </button>
                  <button
                    onClick={handleCheckout}
                    className="py-3 rounded-xl bg-indigo-600 text-white font-medium text-sm hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-1.5 hover:shadow-indigo-600/35 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    Checkout <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
