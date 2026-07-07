import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle2, ChevronRight, CreditCard, ShieldCheck, ArrowLeft, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

type Step = "shipping" | "payment" | "success";

export const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>("shipping");

  // Form Fields State
  const [shippingForm, setShippingForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    zipCode: "",
    country: "United States",
  });

  const [paymentForm, setPaymentForm] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  // Verification errors
  const [formErrors, setFormErrors] = useState<string[]>([]);

  // Generated Order reference ID on success
  const [orderId, setOrderId] = useState("");

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple verification check
    const errors = [];
    if (!shippingForm.firstName) errors.push("First name is required.");
    if (!shippingForm.lastName) errors.push("Last name is required.");
    if (!shippingForm.address) errors.push("Street address is required.");
    if (!shippingForm.city) errors.push("City is required.");
    if (!shippingForm.zipCode) errors.push("Zip / Postal code is required.");
    if (!shippingForm.email.includes("@")) errors.push("Enter a valid email address.");

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors([]);
    setStep("payment");
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = [];
    if (!paymentForm.cardName) errors.push("Cardholder name is required.");
    if (paymentForm.cardNumber.replace(/\s+/g, "").length < 16) errors.push("Enter a valid 16-digit card number.");
    if (!paymentForm.expiry.includes("/")) errors.push("Enter expiry in MM/YY format.");
    if (paymentForm.cvv.length < 3) errors.push("Enter a valid CVV.");

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors([]);
    // Success: trigger confetti, generate order number, clear cart
    const generatedId = `ALPHA-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setStep("success");

    // Clear cart and trigger confetti
    clearCart();
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#6366f1", "#a855f7", "#ec4899", "#ffffff"],
    });
  };

  // Format Card Number
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").substring(0, 16);
    const matches = val.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts: string[] = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setPaymentForm((prev) => ({ ...prev, cardNumber: parts.join(" ") }));
    } else {
      setPaymentForm((prev) => ({ ...prev, cardNumber: val }));
    }
  };

  if (cart.length === 0 && step !== "success") {
    return (
      <div className="pt-32 pb-20 text-center space-y-4">
        <h2 className="font-display font-semibold text-2xl text-gradient-silver">Checkout Empty</h2>
        <p className="text-sm text-dark-muted">No items in your cart to complete checkout.</p>
        <Link
          to="/shop"
          className="inline-block px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-full"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 max-w-5xl mx-auto px-6">
      {/* Step Indicators */}
      {step !== "success" && (
        <div className="flex items-center justify-center gap-2 md:gap-4 mb-12">
          <div className="flex items-center gap-2">
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border ${
                step === "shipping"
                  ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20"
                  : "bg-white/5 border-white/10 text-indigo-400"
              }`}
            >
              1
            </span>
            <span className={`text-xs font-semibold ${step === "shipping" ? "text-white" : "text-dark-muted"}`}>
              Shipping
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-dark-muted" />
          <div className="flex items-center gap-2">
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border ${
                step === "payment"
                  ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20"
                  : "bg-white/5 border-white/10 text-dark-muted"
              }`}
            >
              2
            </span>
            <span className={`text-xs font-semibold ${step === "payment" ? "text-white" : "text-dark-muted"}`}>
              Payment
            </span>
          </div>
        </div>
      )}

      {/* Main Panel Content */}
      <AnimatePresence mode="wait">
        {step === "shipping" && (
          <motion.div
            key="shipping-step"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Shipping Form Details */}
            <form onSubmit={handleShippingSubmit} className="lg:col-span-7 space-y-6">
              <div className="pb-4 border-b border-dark-border">
                <h2 className="font-display font-semibold text-lg text-white">Shipping Address</h2>
                <p className="text-xs text-dark-muted mt-1">Please fill in details for secure delivery.</p>
              </div>

              {formErrors.length > 0 && (
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-xs text-red-400 space-y-1">
                  {formErrors.map((err, i) => (
                    <p key={i}>• {err}</p>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-dark-muted">First Name</label>
                  <input
                    type="text"
                    required
                    value={shippingForm.firstName}
                    onChange={(e) => setShippingForm({ ...shippingForm, firstName: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-dark-muted">Last Name</label>
                  <input
                    type="text"
                    required
                    value={shippingForm.lastName}
                    onChange={(e) => setShippingForm({ ...shippingForm, lastName: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-dark-muted">Email for Updates</label>
                <input
                  type="email"
                  required
                  placeholder="email@domain.com"
                  value={shippingForm.email}
                  onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-dark-muted">Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 100 Main St Apt 4"
                  value={shippingForm.address}
                  onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-dark-muted">City</label>
                  <input
                    type="text"
                    required
                    value={shippingForm.city}
                    onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-dark-muted">Zip Code</label>
                  <input
                    type="text"
                    required
                    value={shippingForm.zipCode}
                    onChange={(e) => setShippingForm({ ...shippingForm, zipCode: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-dark-muted">Country</label>
                  <select
                    value={shippingForm.country}
                    onChange={(e) => setShippingForm({ ...shippingForm, country: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white focus:outline-none focus:border-indigo-500/50 font-sans"
                  >
                    <option value="United States" className="bg-dark-card text-white">United States</option>
                    <option value="Canada" className="bg-dark-card text-white">Canada</option>
                    <option value="United Kingdom" className="bg-dark-card text-white">United Kingdom</option>
                    <option value="Germany" className="bg-dark-card text-white">Germany</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-600/25 transition-all hover:-translate-y-0.5"
              >
                Proceed to Payment <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Right: Cart Summary Panel */}
            <div className="lg:col-span-5 bg-dark-card border border-dark-border p-6 rounded-2xl h-fit space-y-6">
              <h3 className="font-display font-semibold text-sm text-white">Order Summary</h3>
              <div className="divide-y divide-dark-border/40 max-h-[250px] overflow-y-auto pr-2 space-y-4">
                {cart.map((item) => (
                  <div key={`${item.product.id}-${item.selectedColor.name}`} className="flex items-center gap-4 py-3 first:pt-0">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/5 border border-dark-border/50 flex-shrink-0">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-white truncate">{item.product.name}</h4>
                      <p className="text-[10px] text-dark-muted mt-0.5 capitalize">{item.selectedColor.name} x {item.quantity}</p>
                    </div>
                    <span className="text-xs font-semibold text-white">${item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-dark-border pt-4 flex justify-between items-end">
                <span className="text-xs text-dark-muted font-medium">Total Amount Due</span>
                <span className="font-display font-bold text-lg text-white">${cartTotal}</span>
              </div>
            </div>
          </motion.div>
        )}

        {step === "payment" && (
          <motion.div
            key="payment-step"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Credit Card info Form */}
            <form onSubmit={handlePaymentSubmit} className="lg:col-span-7 space-y-6">
              <div className="pb-4 border-b border-dark-border flex items-center justify-between">
                <div>
                  <h2 className="font-display font-semibold text-lg text-white">Payment Method</h2>
                  <p className="text-xs text-dark-muted mt-1">Transaction encrypted under AES-256 standard.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("shipping")}
                  className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              </div>

              {formErrors.length > 0 && (
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-xs text-red-400 space-y-1">
                  {formErrors.map((err, i) => (
                    <p key={i}>• {err}</p>
                  ))}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-dark-muted">Cardholder Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Adrian Vane"
                  value={paymentForm.cardName}
                  onChange={(e) => setPaymentForm({ ...paymentForm, cardName: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-dark-muted">Card Number</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="0000 0000 0000 0000"
                    value={paymentForm.cardNumber}
                    onChange={handleCardNumberChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 pl-12 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                  />
                  <CreditCard className="w-4 h-4 text-white/30 absolute left-4 top-3.5" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-dark-muted">Expiration Date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    value={paymentForm.expiry}
                    onChange={(e) => setPaymentForm({ ...paymentForm, expiry: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-dark-muted">CVV Code</label>
                  <input
                    type="password"
                    required
                    placeholder="•••"
                    maxLength={4}
                    value={paymentForm.cvv}
                    onChange={(e) => setPaymentForm({ ...paymentForm, cvv: e.target.value.replace(/\D/g, "") })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/35 hover:-translate-y-0.5 active:translate-y-0 transition-all text-sm"
              >
                Confirm Payment & Checkout (${cartTotal})
              </button>
            </form>

            {/* Right side: Security Highlights */}
            <div className="lg:col-span-5 bg-dark-card border border-dark-border p-6 rounded-2xl h-fit space-y-4">
              <h3 className="font-display font-semibold text-sm text-white">Trust & Security</h3>
              <div className="space-y-3.5 text-xs text-dark-muted">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <p>Certified PCI-DSS payment compliance. Your payment identifiers are never cached on our servers.</p>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                  <p>Order tracking notifications will be shared at: <span className="text-white font-semibold">{shippingForm.email}</span></p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === "success" && (
          <motion.div
            key="success-step"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", damping: 20, stiffness: 200 }}
            className="max-w-md mx-auto text-center space-y-8 bg-dark-card border border-indigo-500/10 p-8 md:p-12 rounded-3xl glow-primary"
          >
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mx-auto text-emerald-500 animate-pulse-subtle">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-2xl md:text-3xl text-gradient-silver">Order Confirmed</h2>
              <p className="text-sm text-dark-muted leading-relaxed">
                Thank you for your request. Your curation package is already being processed at our sorting facility.
              </p>
            </div>

            {/* Order stats receipt */}
            <div className="bg-black/30 border border-dark-border/60 p-5 rounded-2xl space-y-2.5 text-xs text-left">
              <div className="flex justify-between">
                <span className="text-dark-muted">Order Reference:</span>
                <span className="text-white font-mono font-bold">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-muted">Shipped to:</span>
                <span className="text-white font-semibold capitalize">{shippingForm.firstName} {shippingForm.lastName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-muted">Destination:</span>
                <span className="text-white truncate max-w-[200px]" title={shippingForm.address}>{shippingForm.address}, {shippingForm.city}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => navigate("/shop")}
                className="w-full py-3.5 bg-indigo-650 hover:bg-indigo-600 text-white font-semibold rounded-xl text-sm transition-colors"
              >
                Continue Shopping
              </button>
              <button
                onClick={() => navigate("/")}
                className="w-full py-3.5 bg-white/5 border border-white/10 hover:border-white/20 text-white font-semibold rounded-xl text-sm transition-all"
              >
                Return to Home
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
