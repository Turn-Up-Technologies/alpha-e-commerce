import React, { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, ShoppingCart, Heart, Minus, Plus, ShieldCheck, RefreshCw, Send, Check } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { ProductCard } from "../components/product/ProductCard";
import { motion } from "framer-motion";

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center space-y-4">
        <h2 className="font-display font-semibold text-2xl text-gradient-silver">Product Not Found</h2>
        <p className="text-sm text-dark-muted">We couldn't find the requested design piece.</p>
        <Link
          to="/shop"
          className="inline-block px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-full"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  // State Management
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "specifications" | "reviews">("description");

  // Reset page states when id changes
  useEffect(() => {
    setActiveImage(product.images[0]);
    setSelectedColor(product.colors[0]);
    setQuantity(1);
    setActiveTab("description");
    window.scrollTo(0, 0);
  }, [id, product]);

  // Image Zoom Ref & Mechanics
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ transformOrigin: "center" });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(1.5)",
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: "center",
      transform: "scale(1)",
    });
  };

  // Reviews submission state
  const [reviews, setReviews] = useState([
    { author: "Devon Lane", rating: 5, date: "April 12, 2026", text: "Stunning craftsmanship. Feels solid and heavy. The sound signature is exceptionally clean." },
    { author: "Courtney Henry", rating: 4.5, date: "May 2, 2026", text: "Highly recommend for desks. The finish matches grey space monitors perfectly." }
  ]);
  const [newReview, setNewReview] = useState({ author: "", rating: 5, text: "" });
  const [isReviewSubmitted, setIsReviewSubmitted] = useState(false);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.author.trim() && newReview.text.trim()) {
      setReviews((prev) => [
        {
          author: newReview.author,
          rating: newReview.rating,
          date: "Just Now",
          text: newReview.text,
        },
        ...prev,
      ]);
      setNewReview({ author: "", rating: 5, text: "" });
      setIsReviewSubmitted(true);
      setTimeout(() => setIsReviewSubmitted(false), 3000);
    }
  };

  const recommended = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  const isLiked = isInWishlist(product.id);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 space-y-16">
      {/* Back breadcrumb */}
      <div className="text-xs text-dark-muted flex items-center gap-2">
        <Link to="/" className="hover:text-white transition-colors">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-white transition-colors capitalize">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-white font-medium truncate">{product.name}</span>
      </div>

      {/* Main product showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-x-visible justify-center md:justify-start">
            {product.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(img)}
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-white/5 border-2 transition-all flex-shrink-0 ${
                  activeImage === img ? "border-indigo-500" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img src={img} alt={`thumbnail-${index}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main Zoom Display */}
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="flex-1 aspect-square rounded-3xl overflow-hidden bg-white/5 border border-dark-border relative cursor-zoom-in"
          >
            <img
              src={activeImage}
              alt={product.name}
              style={zoomStyle}
              className="w-full h-full object-cover transition-transform duration-100 ease-out"
            />
            {product.discount && (
              <span className="absolute top-6 left-6 px-3.5 py-1.5 bg-pink-600/90 text-white font-bold text-xs rounded-full uppercase tracking-wider">
                -{product.discount}% OFF
              </span>
            )}
          </div>
        </div>

        {/* Right: Options & Checkout triggers */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
              {product.category.replace("-", " ")}
            </span>

            <h1 className="font-display font-bold text-3xl md:text-4xl text-gradient-silver">
              {product.name}
            </h1>

            {/* Ratings */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${
                      product.rating >= idx + 1
                        ? "fill-amber-400"
                        : product.rating > idx
                        ? "fill-amber-400 opacity-60"
                        : "text-zinc-700"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-white">{product.rating}</span>
              <span className="text-xs text-dark-muted">({product.reviewsCount} verified reviews)</span>
            </div>

            {/* Pricing */}
            <div className="flex items-baseline gap-3 pt-2">
              <span className="font-display font-bold text-2xl md:text-3xl text-white">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-dark-muted line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            {/* Description brief */}
            <p className="text-sm text-dark-muted leading-relaxed">
              {product.description}
            </p>

            {/* Color selection */}
            <div className="space-y-3 pt-4">
              <span className="text-xs text-dark-muted uppercase font-bold tracking-wider">
                Finish Color: <span className="text-white capitalize ml-1">{selectedColor.name}</span>
              </span>
              <div className="flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c)}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedColor.name === c.name ? "border-indigo-500 scale-110" : "border-transparent hover:scale-105"
                    }`}
                  >
                    <span
                      className="w-5.5 h-5.5 rounded-full border border-white/10"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity selection */}
            {product.inStock && (
              <div className="space-y-3 pt-4">
                <span className="text-xs text-dark-muted uppercase font-bold tracking-wider">
                  Quantity:
                </span>
                <div className="flex items-center border border-dark-border rounded-xl bg-black/30 overflow-hidden w-fit">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-3 text-dark-muted hover:text-dark-text hover:bg-white/5 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 font-display font-semibold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-3 text-dark-muted hover:text-dark-text hover:bg-white/5 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Action triggers */}
          <div className="space-y-4 pt-6 border-t border-dark-border/40">
            <div className="flex items-center gap-3">
              {product.inStock ? (
                <button
                  onClick={() => addToCart(product, quantity, selectedColor)}
                  className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-indigo-600/25 transition-all"
                >
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>
              ) : (
                <button className="flex-1 py-4 bg-zinc-850 text-zinc-500 font-semibold rounded-xl cursor-not-allowed border border-zinc-800 text-center">
                  Out of Stock
                </button>
              )}
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-4 border rounded-xl hover:bg-white/5 flex items-center justify-center transition-all ${
                  isLiked ? "border-pink-500/30 text-pink-500" : "border-dark-border text-dark-muted hover:text-white"
                }`}
                title="Save item"
              >
                <Heart className={`w-5 h-5 ${isLiked ? "fill-pink-500" : ""}`} />
              </button>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 text-xs text-dark-muted pt-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Secure payment systems</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <span>30-Day returns guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs description / specs / reviews */}
      <div className="space-y-8 border-t border-dark-border/40 pt-12">
        <div className="flex border-b border-dark-border/50 gap-6">
          {[
            { id: "description", label: "Description" },
            { id: "specifications", label: "Specifications" },
            { id: "reviews", label: `Reviews (${reviews.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 text-sm font-medium relative transition-colors ${
                activeTab === tab.id ? "text-indigo-400" : "text-dark-muted hover:text-white"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.span
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-500 rounded-full"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab contents */}
        <div className="min-h-[150px]">
          {activeTab === "description" && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-dark-muted leading-relaxed max-w-4xl"
            >
              {product.description} Furthering the bounds of modernist design, each segment is precision milled, matching strict architectural workspace aesthetics. Highly scalable performance meets pure organic craftsmanship.
            </motion.p>
          )}

          {activeTab === "specifications" && (
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3.5 max-w-2xl"
            >
              {product.details.map((detail, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-dark-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </motion.ul>
          )}

          {activeTab === "reviews" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Reviews listing */}
              <div className="lg:col-span-7 space-y-6">
                {reviews.map((r, index) => (
                  <div key={index} className="pb-6 border-b border-dark-border/40 last:border-b-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-semibold text-sm text-white">{r.author}</h4>
                      <span className="text-[10px] text-dark-muted">{r.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-400 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            r.rating >= i + 1 ? "fill-amber-400" : "text-zinc-700"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-dark-muted mt-3 leading-relaxed">
                      {r.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Submit a review */}
              <div className="lg:col-span-5 bg-dark-card border border-dark-border p-6 rounded-2xl h-fit space-y-6">
                <div>
                  <h3 className="font-display font-semibold text-sm text-white">Write a Review</h3>
                  <p className="text-[10px] text-dark-muted mt-1">Share your experience with other customers.</p>
                </div>

                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-dark-muted">Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Jane Doe"
                      value={newReview.author}
                      onChange={(e) => setNewReview((prev) => ({ ...prev, author: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-dark-muted">Rating</label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          type="button"
                          key={val}
                          onClick={() => setNewReview((prev) => ({ ...prev, rating: val }))}
                          className={`p-1.5 rounded-lg border transition-all ${
                            newReview.rating >= val
                              ? "border-amber-500/40 text-amber-400 bg-amber-500/5"
                              : "border-dark-border text-dark-muted"
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-dark-muted">Comment</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Your feedback..."
                      value={newReview.text}
                      onChange={(e) => setNewReview((prev) => ({ ...prev, text: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50 resize-none font-sans"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all"
                  >
                    {isReviewSubmitted ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" /> Review Submitted
                      </>
                    ) : (
                      <>
                        Submit Review <Send className="w-3 h-3" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Recommended Products */}
      {recommended.length > 0 && (
        <div className="space-y-8 border-t border-dark-border/40 pt-12">
          <h2 className="font-display font-semibold text-xl text-gradient-silver">
            Recommended Curation
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {recommended.map((prod, idx) => (
              <ProductCard key={prod.id} product={prod} index={idx} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
