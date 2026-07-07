import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Send, ArrowRight, ShieldCheck, Truck, RefreshCw } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 4000);
    }
  };

  const footerLinks = {
    shop: [
      { name: "All Products", path: "/shop" },
      { name: "Acoustics & Audio", path: "/shop?category=acoustics" },
      { name: "Workspace Setup", path: "/shop?category=desk-setup" },
      { name: "Smart Wearables", path: "/shop?category=wearables" },
      { name: "Lumina Lighting", path: "/shop?category=lighting" },
    ],
    company: [
      { name: "Our Story", path: "/about" },
      { name: "Journal & Blog", path: "/about" },
      { name: "Careers", path: "/about" },
      { name: "Contact Press", path: "/contact" },
    ],
    support: [
      { name: "Inquire / Contact", path: "/contact" },
      { name: "Shipping & Delivery", path: "/about" },
      { name: "Returns & Exchanges", path: "/about" },
      { name: "Warranty Info", path: "/about" },
    ],
  };

  return (
    <footer className="bg-black border-t border-dark-border mt-20">
      {/* Service Highlights */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-dark-border/40">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/5 border border-white/5 rounded-2xl text-indigo-400">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-medium text-dark-text text-sm">Complimentary Shipping</h4>
            <p className="text-xs text-dark-muted mt-1 leading-relaxed">
              Standard secure delivery is automatically applied to all worldwide orders.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/5 border border-white/5 rounded-2xl text-indigo-400">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-medium text-dark-text text-sm">30-Day Evaluation Period</h4>
            <p className="text-xs text-dark-muted mt-1 leading-relaxed">
              If your curation is not completely perfect, return it back within 30 days hassle-free.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/5 border border-white/5 rounded-2xl text-indigo-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-medium text-dark-text text-sm">Two-Year Comprehensive Warranty</h4>
            <p className="text-xs text-dark-muted mt-1 leading-relaxed">
              Every ALPHA piece is covered under our premium factory-backed coverage guarantee.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Brand Curation */}
        <div className="md:col-span-4 space-y-6">
          <Link
            to="/"
            className="font-display font-bold text-2xl tracking-widest text-gradient-silver inline-block"
          >
            ALPHA
          </Link>
          <p className="text-sm text-dark-muted leading-relaxed">
            High-end designer tech accessories, audiophile-grade sound, and smart ambient objects engineered to craft the modern workspace.
          </p>
          <div className="flex items-center gap-3">
            {[
              {
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                ),
                url: "#",
              },
              {
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                ),
                url: "#",
              },
              {
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.96-4.358-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                ),
                url: "#",
              },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                className="w-9 h-9 rounded-full bg-white/5 border border-white/5 hover:border-indigo-500/30 hover:bg-indigo-500/5 text-dark-muted hover:text-white flex items-center justify-center transition-all duration-200"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links Column Group */}
        <div className="md:col-span-5 grid grid-cols-3 gap-6">
          <div>
            <h5 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4">
              Curation
            </h5>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-xs text-dark-muted hover:text-indigo-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4">
              Concept
            </h5>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-xs text-dark-muted hover:text-indigo-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4">
              Inquire
            </h5>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-xs text-dark-muted hover:text-indigo-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="md:col-span-3 space-y-4">
          <h5 className="font-display font-semibold text-xs text-white uppercase tracking-wider">
            Newsletter
          </h5>
          <p className="text-xs text-dark-muted leading-relaxed">
            Register to receive exclusive preview access to new architectural collections and sales updates.
          </p>
          <form onSubmit={handleSubscribe} className="relative">
            <input
              type="email"
              required
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 pr-12 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50 transition-all font-sans"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
            >
              {isSubscribed ? <Send className="w-3.5 h-3.5 animate-pulse" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </button>
          </form>
          {isSubscribed && (
            <p className="text-[10px] text-green-400 animate-fade-in">
              Curation subscription activated. Welcome to ALPHA.
            </p>
          )}
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-dark-border/40 py-8 text-center text-[10px] text-dark-muted space-y-1.5">
        <p>© {new Date().getFullYear()} ALPHA Spaces. All designs reserved.</p>
        <p className="opacity-50">Precision Workspace Craftsmanship.</p>
        <p className="text-[10px] text-indigo-400/80 font-medium">
          Made by <span className="text-indigo-400 font-semibold">muhammadaminaamir</span> • <a href="mailto:muhammadaminaamir@gmail.com" className="hover:underline hover:text-indigo-300">muhammadaminaamir@gmail.com</a>
        </p>
      </div>
    </footer>
  );
};
