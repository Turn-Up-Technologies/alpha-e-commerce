import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingCart, Star, Sparkles, Flame, Clock } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "../data/products";
import { ProductCard } from "../components/product/ProductCard";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

export const Home: React.FC = () => {
  const { addToCart } = useCart();
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const flashSaleProduct = PRODUCTS.find((p) => p.id === "prod-1") || PRODUCTS[0];

  // Countdown timer for Flash Sale
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 34, seconds: 12 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(interval);
          return { hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  const brandLogos = [
    { name: "Apple-inspired", text: "SPATIAL" },
    { name: "Stripe-inspired", text: "STRIPE" },
    { name: "Linear-inspired", text: "LINEAR" },
    { name: "Framer-inspired", text: "FRAMER" },
    { name: "Shopify-inspired", text: "SHOPIFY" },
    { name: "Vercel-inspired", text: "VERCEL" },
    { name: "Tesla-inspired", text: "DESIGNS" },
  ];

  const testimonials = [
    {
      name: "Adrian Vane",
      role: "Architect & Spatial Designer",
      comment: "ALPHA's acoustics completely changed my desk workspace. Sound quality matches the pure minimalist aesthetics.",
      rating: 5,
    },
    {
      name: "Elena Rostova",
      role: "Creative Director",
      comment: "The titanium timepiece is incredibly lightweight. The finishing details rival standard luxury watchmakers.",
      rating: 5,
    },
    {
      name: "Marcus Aurelius",
      role: "Product Developer",
      comment: "Every element of the Lumina lights is perfect. Sound reactiveness integration makes night desk coding pure joy.",
      rating: 5,
    },
  ];

  return (
    <div className="relative w-full overflow-hidden bg-gradient-alpha">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-24 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" /> Introducing the 2026 Studio Collection
          </motion.div>

          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-none text-gradient-silver">
            Redefining <br className="hidden sm:inline" /> Space & Acoustics.
          </h1>

          <p className="text-base md:text-xl text-dark-muted max-w-2xl mx-auto leading-relaxed">
            Discover a premium curation of luxury tech items, mechanical elements, and organic ambient light pieces designed to elevate your workspace aesthetics.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/shop"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-zinc-950 font-semibold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 group shadow-xl hover:shadow-white/10 hover:-translate-y-0.5"
            >
              Shop Collection <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/categories"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-white/20 text-white font-semibold hover:bg-white/10 transition-all flex items-center justify-center"
            >
              Browse Categories
            </Link>
          </div>
        </div>

        {/* Ambient decorative elements */}
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl -z-10 animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10 animate-float" style={{ animationDelay: "2s" }} />
      </section>

      {/* 2. Brand Ribbon (Infinite scroll) */}
      <section className="bg-dark-card/90 py-10 border-y border-dark-border/40 overflow-hidden relative backdrop-blur-sm">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-dark-card to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-dark-card to-transparent z-10" />
        <div className="flex w-[200%] animate-infinite-scroll">
          {/* Render twice for continuous loop */}
          {[...brandLogos, ...brandLogos].map((brand, idx) => (
            <div
              key={idx}
              className="flex-1 text-center font-display font-bold text-lg md:text-xl tracking-widest text-zinc-700/60 select-none whitespace-nowrap mx-8"
            >
              {brand.text}
            </div>
          ))}
        </div>
      </section>

      {/* 3. Bento Grid Categories */}
      <section className="max-w-7xl mx-auto px-6 py-24 space-y-12">
        <div className="text-center md:text-left space-y-2">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-gradient-silver">
            Curated Categories
          </h2>
          <p className="text-sm text-dark-muted">
            Explore products by workspace aesthetics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, idx) => {
            const isLarge = cat.size === "large";
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group relative rounded-3xl overflow-hidden border border-dark-border/60 hover:border-indigo-500/30 transition-all ${
                  isLarge ? "md:col-span-2 h-[350px]" : "h-[350px]"
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20 flex flex-col justify-end h-full space-y-2">
                  <h3 className="font-display font-bold text-xl md:text-2xl text-white">
                    {cat.name}
                  </h3>
                  <p className="text-xs md:text-sm text-dark-muted max-w-md">
                    {cat.description}
                  </p>
                  <Link
                    to={`/shop?category=${cat.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 mt-2 hover:text-indigo-300 transition-colors group/btn w-fit"
                  >
                    View products <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. Flash Sale Count Down */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden border border-indigo-500/20 bg-dark-card glow-primary p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12"
        >
          {/* Background vector glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Details */}
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-pink-500/10 border border-pink-500/20 text-pink-400 rounded-full text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5" /> FLASH OFFER
            </div>

            <h2 className="font-display font-semibold text-3xl md:text-4xl text-gradient-silver">
              Limited Edition AeroPulse ANC
            </h2>

            <p className="text-sm text-dark-muted leading-relaxed max-w-xl">
              Secure our flagship studio ANC headphones at premium promotional rates. Complete audio isolation is just a click away.
            </p>

            {/* Countdown timer */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-1 text-dark-muted text-xs uppercase tracking-wider font-semibold">
                <Clock className="w-4 h-4 text-indigo-400" /> Offer Ends In:
              </div>
              <div className="flex items-center gap-2">
                {[
                  { value: timeLeft.hours, label: "H" },
                  { value: timeLeft.minutes, label: "M" },
                  { value: timeLeft.seconds, label: "S" },
                ].map((unit, index) => (
                  <div key={index} className="flex items-baseline gap-0.5">
                    <span className="font-display font-bold text-xl md:text-2xl text-white bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-xl">
                      {formatNumber(unit.value)}
                    </span>
                    <span className="text-[10px] text-indigo-400 font-bold uppercase">{unit.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => addToCart(flashSaleProduct, 1, flashSaleProduct.colors[0])}
                className="w-full sm:w-auto px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 transition-all hover:-translate-y-0.5"
              >
                Add to Cart <ShoppingCart className="w-4 h-4" />
              </button>
              <Link
                to={`/product/${flashSaleProduct.id}`}
                className="w-full sm:w-auto px-6 py-3.5 bg-white/5 border border-white/10 hover:border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all flex items-center justify-center"
              >
                Learn details
              </Link>
            </div>
          </div>

          {/* Product Image */}
          <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-b from-indigo-500/10 to-transparent border border-white/5 rounded-2xl overflow-hidden flex-shrink-0 flex items-center justify-center relative">
            <img
              src={flashSaleProduct.images[0]}
              alt={flashSaleProduct.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute bottom-4 right-4 bg-pink-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg">
              SAVE ${flashSaleProduct.originalPrice ? flashSaleProduct.originalPrice - flashSaleProduct.price : 50}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 5. Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-24 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-display font-semibold text-3xl md:text-4xl text-gradient-silver">
              Signature Creations
            </h2>
            <p className="text-sm text-dark-muted">
              Select design elements to redesign your modern environment.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group"
          >
            Explore all collection <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-24 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-gradient-silver">
            Selected Appreciations
          </h2>
          <p className="text-sm text-dark-muted">
            Read comments from global curators who modified their desk setups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-2xl border border-dark-border/60 bg-dark-card flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-dark-muted leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>
              <div className="pt-6 border-t border-dark-border/40 mt-6">
                <h4 className="font-display font-semibold text-sm text-dark-text">{t.name}</h4>
                <p className="text-[10px] text-indigo-400 font-semibold mt-0.5">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. Newsletter Section */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="relative rounded-3xl border border-dark-border/60 bg-black/40 backdrop-blur-md p-10 md:p-16 space-y-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />

          <div className="space-y-3 relative">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-gradient-silver">
              Join the Curation Club
            </h2>
            <p className="text-sm text-dark-muted max-w-lg mx-auto">
              Get notified of exclusive releases, production drops, and unique design guides.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing to ALPHA!");
            }}
            className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto relative"
          >
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full bg-white/5 border border-white/10 rounded-full py-3.5 px-6 text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-500/50 transition-all font-sans"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-sm transition-all whitespace-nowrap shadow-lg shadow-white/5"
            >
              Sign Up
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
