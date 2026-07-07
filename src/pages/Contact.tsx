import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "support", message: "" });
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors([]);

    const errors = [];
    if (!form.name.trim()) errors.push("Please provide your name.");
    if (!form.email.includes("@")) errors.push("Enter a valid email address.");
    if (!form.message.trim()) errors.push("Message details are empty.");

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    // Success simulation
    setIsSuccess(true);
    setForm({ name: "", email: "", subject: "support", message: "" });
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 space-y-16">
      {/* Title */}
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <h1 className="font-display font-bold text-4xl text-gradient-silver">
          Contact Curation
        </h1>
        <p className="text-sm text-dark-muted leading-relaxed">
          Submit technical inquires, shipping questions, or designer requests.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Contact Form details */}
        <div className="lg:col-span-7 bg-dark-card border border-dark-border p-8 rounded-3xl space-y-6">
          <h2 className="font-display font-semibold text-lg text-white">Inquiry Form</h2>

          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 text-center space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mx-auto text-emerald-500">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-sm text-white">Inquiry Transmitted</h3>
              <p className="text-xs text-dark-muted max-w-xs mx-auto leading-relaxed">
                Thank you for reaching out. An ALPHA curator will respond to your registered email address within 24 hours.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {formErrors.length > 0 && (
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-xs text-red-400 space-y-1">
                  {formErrors.map((err, i) => (
                    <p key={i}>• {err}</p>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-dark-muted">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-dark-muted">Email Address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-dark-muted">Subject Category</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white focus:outline-none focus:border-indigo-500/50 font-sans"
                >
                  <option value="support" className="bg-dark-card text-white">General Customer Support</option>
                  <option value="press" className="bg-dark-card text-white">Press Curation & Curation Requests</option>
                  <option value="wholesale" className="bg-dark-card text-white">Architect Partnership Inquiry</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-dark-muted">Message Details</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/50 resize-none font-sans"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-600/25 transition-all hover:-translate-y-0.5"
              >
                Transmit Message <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Right: Contact details & Mock Grid Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 bg-dark-card border border-dark-border rounded-3xl space-y-6">
            <h2 className="font-display font-semibold text-lg text-white">Our Details</h2>
            <div className="space-y-4 text-xs text-dark-muted">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-indigo-400">
                  <Mail className="w-4 h-4" />
                </div>
                <span>curations@alphaspaces.com</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-indigo-400">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+1 (800) ALPHA-DESIGNS</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-indigo-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>80 Hudson Yards, Suite 44A, New York NY</span>
              </div>
            </div>
          </div>

          {/* Aesthetic Mock grid coordinate map */}
          <div className="h-60 rounded-3xl bg-black border border-dark-border overflow-hidden relative p-4 flex flex-col justify-between">
            {/* Tech grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px]" />
            <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

            {/* Simulated location node */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
              <span className="w-4.5 h-4.5 bg-indigo-500/20 border border-indigo-400 rounded-full flex items-center justify-center animate-pulse">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
              </span>
              <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-[8px] font-bold text-white uppercase rounded mt-1.5 tracking-wider shadow-lg">
                ALPHA NYC HQ
              </span>
            </div>

            <div className="z-10 text-[9px] font-mono text-dark-muted">
              COORDS: 40.7538° N, 74.0022° W
            </div>
            <div className="z-10 text-[9px] font-mono text-dark-muted text-right self-end">
              ACTIVE LINKED NODES: OK
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
