import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Box } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/products";
import { motion } from "framer-motion";

export const Categories: React.FC = () => {
  // Compute quantities per category slug
  const getProductCount = (categorySlug: string) => {
    return PRODUCTS.filter((p) => p.category === categorySlug).length;
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 space-y-12">
      {/* Title */}
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <h1 className="font-display font-bold text-4xl text-gradient-silver">
          Aesthetic Aesthetics
        </h1>
        <p className="text-sm text-dark-muted leading-relaxed">
          Select design dimensions crafted for acoustic isolation and layout productivity.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4">
        {CATEGORIES.map((cat, idx) => {
          const isFirstOrFourth = idx === 0 || idx === 3;
          const gridSpan = isFirstOrFourth ? "md:col-span-7" : "md:col-span-5";
          const count = getProductCount(cat.slug);

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group relative h-[380px] rounded-3xl overflow-hidden border border-dark-border/60 hover:border-indigo-500/25 transition-all ${gridSpan}`}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />

              {/* Hover Zoom Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Content Panel */}
              <div className="absolute inset-0 p-8 z-20 flex flex-col justify-between">
                {/* Count Badge (Top) */}
                <div className="w-fit px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Box className="w-3.5 h-3.5" /> {count} {count === 1 ? "Product" : "Products"}
                </div>

                {/* Details (Bottom) */}
                <div className="space-y-3 pt-6">
                  <h2 className="font-display font-bold text-2xl md:text-3xl text-white">
                    {cat.name}
                  </h2>
                  <p className="text-xs md:text-sm text-dark-muted max-w-md leading-relaxed">
                    {cat.description}
                  </p>
                  <Link
                    to={`/shop?category=${cat.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 mt-2 hover:text-indigo-300 transition-all group/btn"
                  >
                    Explore collection <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
