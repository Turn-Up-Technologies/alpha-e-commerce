import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

export const Wishlist: React.FC = () => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleQuickAdd = (product: any) => {
    addToCart(product, 1, product.colors[0]);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6">
      {/* Title */}
      <div className="mb-10 text-center md:text-left space-y-2">
        <h1 className="font-display font-bold text-4xl text-gradient-silver">
          Saved Designs
        </h1>
        <p className="text-sm text-dark-muted">
          Your personal curation of premium objects.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="h-[400px] border border-dashed border-dark-border rounded-3xl flex flex-col items-center justify-center text-center p-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
            <Heart className="w-8 h-8 text-dark-muted" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display font-medium text-dark-text">Your wishlist is empty</h2>
            <p className="text-xs text-dark-muted max-w-[280px] mx-auto leading-relaxed">
              Pin items you love during browsing to curate your ideal ambient catalog.
            </p>
          </div>
          <Link
            to="/shop"
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-full shadow-lg shadow-indigo-600/20"
          >
            Start Exploring
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group relative flex flex-col bg-dark-card border border-dark-border hover:border-indigo-500/20 rounded-2xl overflow-hidden transition-all duration-300"
            >
              {/* Image panel */}
              <div className="relative aspect-square w-full bg-black/10 overflow-hidden">
                <Link to={`/product/${product.id}`} className="block w-full h-full">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                {/* Remove button overlay */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 border border-white/10 hover:border-red-500/40 text-dark-muted hover:text-red-400 flex items-center justify-center transition-colors"
                  title="Remove from saved list"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Info panel */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-widest">
                    {product.category}
                  </span>
                  <Link to={`/product/${product.id}`} className="block">
                    <h3 className="font-display font-medium text-sm text-dark-text truncate hover:text-indigo-400 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="font-display font-semibold text-sm text-white">
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-dark-muted line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                {product.inStock ? (
                  <button
                    onClick={() => handleQuickAdd(product)}
                    className="w-full py-2.5 bg-indigo-650 hover:bg-indigo-600 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                  </button>
                ) : (
                  <button className="w-full py-2.5 bg-zinc-850 text-zinc-500 font-semibold text-xs rounded-xl cursor-not-allowed border border-zinc-800 text-center">
                    Out of Stock
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
