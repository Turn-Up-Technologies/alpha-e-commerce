import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import { motion } from "framer-motion";

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="font-display font-black text-8xl md:text-9xl text-gradient-silver select-none"
      >
        404
      </motion.div>

      <div className="space-y-2">
        <h2 className="font-display font-semibold text-lg text-white">Out of Bounds</h2>
        <p className="text-sm text-dark-muted max-w-xs mx-auto leading-relaxed">
          The requested coordinate or design layout is currently not mapped in our catalog.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
        <Link
          to="/"
          className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-600/25 hover:-translate-y-0.5 active:translate-y-0 transition-all"
        >
          <Home className="w-3.5 h-3.5" /> Return Home
        </Link>
        <Link
          to="/shop"
          className="w-full sm:w-auto px-6 py-3 bg-white/5 border border-white/10 hover:border-white/20 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 hover:bg-white/10 transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
        </Link>
      </div>
    </div>
  );
};
