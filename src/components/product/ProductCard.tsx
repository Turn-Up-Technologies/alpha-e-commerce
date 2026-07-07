import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star, Eye } from "lucide-react";
import type { Product } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isLiked = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to the first color choice
    addToCart(product, 1, product.colors[0]);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: Math.min((index % 4) * 0.05, 0.15), ease: "easeOut" }}
      className="group relative flex flex-col bg-dark-card border border-dark-border/60 hover:border-indigo-500/20 rounded-2xl overflow-hidden transition-all duration-350"
    >
      {/* Product Image Panel */}
      <div className="relative aspect-square w-full bg-black/10 overflow-hidden">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          {/* Main Product Image with Hover Zoom */}
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Badges (Top Left) */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
          {product.isNew && (
            <span className="px-3 py-1 bg-indigo-600/90 backdrop-blur-md text-[10px] uppercase font-bold tracking-widest text-white rounded-full">
              NEW
            </span>
          )}
          {product.discount && (
            <span className="px-3 py-1 bg-pink-600/90 backdrop-blur-md text-[10px] uppercase font-bold tracking-widest text-white rounded-full">
              -{product.discount}%
            </span>
          )}
          {!product.inStock && (
            <span className="px-3 py-1 bg-zinc-800/90 backdrop-blur-md text-[10px] uppercase font-bold tracking-widest text-zinc-400 rounded-full border border-zinc-700/30">
              OUT OF STOCK
            </span>
          )}
        </div>

        {/* Action Overlays (Top Right) */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
          <button
            onClick={handleLike}
            className={`w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:border-pink-500/30 hover:bg-pink-500/10 flex items-center justify-center transition-all ${
              isLiked ? "text-pink-500 border-pink-500/30" : "text-white hover:text-pink-400"
            }`}
            aria-label="Wishlist"
          >
            <Heart className={`w-4 h-4 ${isLiked ? "fill-pink-500" : ""}`} />
          </button>
        </div>

        {/* Hover Quick Actions Overlay */}
        {product.inStock && (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-10 pointer-events-none group-hover:pointer-events-auto">
            <Link
              to={`/product/${product.id}`}
              className="w-11 h-11 rounded-full bg-white text-zinc-950 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform"
              title="View details"
            >
              <Eye className="w-5 h-5" />
            </Link>
            <button
              onClick={handleQuickAdd}
              className="w-11 h-11 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform"
              title="Quick Add to Cart"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Info Container */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-indigo-400 font-semibold tracking-wide capitalize">
              {product.category.replace("-", " ")}
            </span>
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="w-3 h-3 fill-amber-400" />
              <span className="font-semibold">{product.rating}</span>
            </div>
          </div>

          {/* Product Name */}
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-display font-medium text-dark-text text-sm hover:text-indigo-400 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price & Colors Footer */}
        <div className="flex items-center justify-between pt-4 mt-auto border-t border-dark-border/40">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-semibold text-sm text-dark-text">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-dark-muted line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Color Dots */}
          <div className="flex items-center gap-1">
            {product.colors.map((c) => (
              <span
                key={c.name}
                className="w-2.5 h-2.5 rounded-full border border-white/10"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
