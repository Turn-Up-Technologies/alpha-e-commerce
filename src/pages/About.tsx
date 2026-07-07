import React, { useState, useEffect } from "react";
import { Award, Compass, Cpu } from "lucide-react";
import { motion } from "framer-motion";

// Helper Count-Up Widget Component
const CountUp: React.FC<{ end: number; duration: number; prefix?: string; suffix?: string }> = ({
  end,
  duration,
  prefix = "",
  suffix = "",
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16); // ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration]);

  return (
    <span>
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

export const About: React.FC = () => {
  const brandValues = [
    {
      icon: <Compass className="w-6 h-6 text-indigo-400" />,
      title: "Visionary Architecture",
      desc: "We prioritize clean geometries, premium material selections, and solid structures.",
    },
    {
      icon: <Cpu className="w-6 h-6 text-indigo-400" />,
      title: "Tech Harmonization",
      desc: "Our products bridge state-of-the-art silicon components with organic aesthetic frames.",
    },
    {
      icon: <Award className="w-6 h-6 text-indigo-400" />,
      title: "Uncompromising Quality",
      desc: "Every design is factory evaluation tested under stringent tactile response levels.",
    },
  ];

  const timeline = [
    {
      year: "2024",
      title: "The Genesis",
      desc: "ALPHA was conceived by a small group of design engineers frustrated with plastic, common desktop setups.",
    },
    {
      year: "2025",
      title: "Audio Experimentations",
      desc: "Our engineering division launched the AeroPulse acoustic headset, winning various awards for spatial acoustics.",
    },
    {
      year: "2026",
      title: "Aesthetic Expansion",
      desc: "Launching our current collection, redefining smart ambient desk objects and smart setups worldwide.",
    },
  ];

  const team = [
    {
      name: "Marcus Sterling",
      role: "Lead Hardware Engineer",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
    },
    {
      name: "Sophia Vane",
      role: "Head of Aesthetics",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
    },
    {
      name: "Aidan Croft",
      role: "Spatial Acoustic Architect",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop",
    },
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 space-y-24">
      {/* Narrative Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-semibold text-indigo-400 uppercase tracking-widest"
          >
            OUR PHILOSOPHY
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-gradient-silver tracking-tight"
          >
            Aesthetics are not secondary.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm md:text-base text-dark-muted leading-relaxed"
          >
            We believe that the tools and objects you surround yourself with shape your focus, your mood, and your thoughts. The common workspace has been flooded with disposable components. ALPHA stands against that trend by engineering titanium, aluminum, and fine-grain wood items that persist.
          </motion.p>
        </div>

        {/* Dynamic Counter widgets grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {[
            { value: 12, suffix: "k+", label: "Active Curation Members" },
            { value: 99, suffix: "%", label: "Acoustic Satisfaction Index" },
            { value: 4, suffix: "k+", label: "Design Shipments Processed" },
            { value: 100, suffix: "%", label: "Encrypted Transactions" },
          ].map((stat, idx) => (
            <div key={idx} className="p-6 bg-dark-card border border-dark-border rounded-2xl text-center space-y-2">
              <span className="font-display font-bold text-3xl md:text-4xl text-indigo-400">
                <CountUp end={stat.value} duration={1500} suffix={stat.suffix} />
              </span>
              <p className="text-[10px] text-dark-muted font-semibold uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Values */}
      <section className="space-y-12">
        <h2 className="font-display font-bold text-2xl text-center text-gradient-silver">
          ALPHA Commitments
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {brandValues.map((val, idx) => (
            <div key={idx} className="p-8 bg-dark-card border border-dark-border rounded-2xl space-y-4">
              <div className="p-3 bg-white/5 border border-white/5 rounded-2xl w-fit">
                {val.icon}
              </div>
              <h3 className="font-display font-semibold text-white text-base">{val.title}</h3>
              <p className="text-xs text-dark-muted leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="space-y-12 max-w-4xl mx-auto">
        <h2 className="font-display font-bold text-2xl text-center text-gradient-silver">
          Evolutionary Milestones
        </h2>
        <div className="relative border-l border-dark-border pl-6 space-y-10 ml-4">
          {timeline.map((item, idx) => (
            <div key={idx} className="relative">
              {/* timeline point dot */}
              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-indigo-500 border-4 border-dark-bg" />
              <div className="space-y-1.5">
                <span className="font-display font-bold text-sm text-indigo-400">{item.year}</span>
                <h3 className="font-display font-semibold text-white text-base">{item.title}</h3>
                <p className="text-xs text-dark-muted leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Curation */}
      <section className="space-y-12">
        <h2 className="font-display font-bold text-2xl text-center text-gradient-silver">
          The Crafting Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((t, idx) => (
            <div key={idx} className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden text-center group">
              <div className="h-60 overflow-hidden relative">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display font-semibold text-white text-sm">{t.name}</h3>
                <p className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider mt-1">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
