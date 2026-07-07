import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, SlidersHorizontal, Search, RotateCcw, X } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "../data/products";
import { ProductCard } from "../components/product/ProductCard";
import { motion, AnimatePresence } from "framer-motion";

export const ProductList: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(700);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("featured");

  // Mobile Filter Drawer Toggle
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Sync URL parameters on mount/change
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory("all");
    }

    const searchParam = searchParams.get("search");
    if (searchParam) {
      setSearchQuery(searchParam);
    } else {
      setSearchQuery("");
    }
  }, [searchParams]);

  // Handle Category click, updating URL params
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    const newParams = new URLSearchParams(searchParams);
    if (category === "all") {
      newParams.delete("category");
    } else {
      newParams.set("category", category);
    }
    setSearchParams(newParams);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setMaxPrice(700);
    setMinRating(0);
    setSortBy("featured");
    setSearchParams({});
  };

  // Filter and Sort calculation
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    const matchesPrice = product.price <= maxPrice;
    const matchesRating = product.rating >= minRating;

    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0; // "featured" or default
  });

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6">
      {/* Title */}
      <div className="mb-10 text-center md:text-left space-y-2">
        <h1 className="font-display font-bold text-4xl text-gradient-silver">
          Studio Catalog
        </h1>
        <p className="text-sm text-dark-muted">
          Browse our high-end, carefully curated desk and audio gear.
        </p>
      </div>

      {/* Control bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-dark-border mb-8">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all font-sans"
          />
          <Search className="w-4 h-4 text-white/30 absolute left-3.5 top-3.5" />
        </div>

        {/* Sort and mobile filter toggle */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <button
            onClick={() => setIsFilterDrawerOpen(true)}
            className="flex md:hidden items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs font-semibold text-white hover:bg-white/10 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-dark-muted hidden sm:inline">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white focus:outline-none focus:border-indigo-500/50 transition-all font-sans"
            >
              <option value="featured" className="bg-dark-card text-white">Featured</option>
              <option value="price-low" className="bg-dark-card text-white">Price: Low to High</option>
              <option value="price-high" className="bg-dark-card text-white">Price: High to Low</option>
              <option value="rating" className="bg-dark-card text-white">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block space-y-8">
          {/* Category List */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm text-gradient-silver uppercase tracking-wider">
              Categories
            </h3>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => handleCategoryChange("all")}
                className={`text-left text-sm py-2 px-3 rounded-xl transition-all ${
                  selectedCategory === "all"
                    ? "bg-indigo-600/10 text-indigo-400 font-semibold"
                    : "text-dark-muted hover:text-dark-text hover:bg-white/5"
                }`}
              >
                All Gear
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`text-left text-sm py-2 px-3 rounded-xl transition-all ${
                    selectedCategory === cat.slug
                      ? "bg-indigo-600/10 text-indigo-400 font-semibold"
                      : "text-dark-muted hover:text-dark-text hover:bg-white/5"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Budget Range */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-sm text-gradient-silver uppercase tracking-wider">
                Max Budget
              </h3>
              <span className="text-xs font-semibold text-indigo-400">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="50"
              max="700"
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-indigo-500 bg-white/10 rounded-lg cursor-pointer"
            />
            <div className="flex items-center justify-between text-[10px] text-dark-muted">
              <span>$50</span>
              <span>$700</span>
            </div>
          </div>

          {/* Minimum Rating */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm text-gradient-silver uppercase tracking-wider">
              Minimum Rating
            </h3>
            <div className="flex flex-col gap-2">
              {[4, 4.5, 4.8].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setMinRating(rating === minRating ? 0 : rating)}
                  className={`flex items-center gap-2 text-xs py-1.5 px-3 rounded-lg border transition-all ${
                    minRating === rating
                      ? "border-indigo-500/40 bg-indigo-500/5 text-indigo-400 font-semibold"
                      : "border-transparent text-dark-muted hover:text-dark-text hover:bg-white/5"
                  }`}
                >
                  <span>★ {rating}+ Stars</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reset button */}
          <button
            onClick={handleResetFilters}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dark-border hover:bg-white/5 text-xs text-dark-text font-medium transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Clear Filters
          </button>
        </aside>

        {/* Product Grid Panel */}
        <main className="lg:col-span-3 space-y-6">
          {filteredProducts.length === 0 ? (
            <div className="h-[400px] border border-dashed border-dark-border rounded-3xl flex flex-col items-center justify-center text-center p-6 space-y-4">
              <p className="text-sm text-dark-muted">
                No designs matched your filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-full shadow-lg shadow-indigo-600/20"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterDrawerOpen(false)}
            />
            <motion.div
              className="fixed bottom-0 left-0 right-0 max-h-[85vh] bg-dark-bg border-t border-dark-border rounded-t-3xl p-6 z-[101] overflow-y-auto space-y-8 flex flex-col justify-between"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-dark-border mb-6">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-indigo-400" />
                    <h2 className="font-display font-semibold text-dark-text">Filters</h2>
                  </div>
                  <button
                    onClick={() => setIsFilterDrawerOpen(false)}
                    className="p-2 text-dark-muted hover:text-white rounded-full hover:bg-white/5"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Categories */}
                <div className="space-y-4 mb-6">
                  <h3 className="text-xs uppercase tracking-wider text-dark-muted font-bold">Categories</h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleCategoryChange("all")}
                      className={`px-4 py-2 rounded-xl text-xs transition-all ${
                        selectedCategory === "all"
                          ? "bg-indigo-600 text-white font-semibold"
                          : "bg-white/5 border border-white/10 text-dark-muted"
                      }`}
                    >
                      All Gear
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => handleCategoryChange(cat.slug)}
                        className={`px-4 py-2 rounded-xl text-xs transition-all ${
                          selectedCategory === cat.slug
                            ? "bg-indigo-600 text-white font-semibold"
                            : "bg-white/5 border border-white/10 text-dark-muted"
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Budget */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="uppercase tracking-wider text-dark-muted font-bold">Max Budget</span>
                    <span className="text-indigo-400 font-bold">${maxPrice}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="700"
                    step="10"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-indigo-500 bg-white/10 rounded-lg"
                  />
                </div>

                {/* Min rating */}
                <div className="space-y-4 mb-6">
                  <h3 className="text-xs uppercase tracking-wider text-dark-muted font-bold">Min Rating</h3>
                  <div className="flex gap-2">
                    {[4, 4.5, 4.8].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setMinRating(rating === minRating ? 0 : rating)}
                        className={`px-4 py-2 rounded-xl text-xs transition-all border ${
                          minRating === rating
                            ? "border-indigo-500/40 bg-indigo-500/5 text-indigo-400 font-semibold"
                            : "border-white/10 text-dark-muted bg-white/5"
                        }`}
                      >
                        ★ {rating}+ Stars
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-dark-border">
                <button
                  onClick={handleResetFilters}
                  className="py-3 rounded-xl border border-dark-border text-dark-text font-medium text-xs hover:bg-white/5 transition-all text-center"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="py-3 rounded-xl bg-indigo-600 text-white font-medium text-xs hover:bg-indigo-500 transition-all text-center"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
