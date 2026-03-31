import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] },
  }),
};

const Hero = () => {
  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="hero-bg flex items-end"
    >
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 pb-20 lg:pb-32 pt-40">
        <motion.div
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={fadeUp} custom={0} className="red-accent-line mb-8" />

          <motion.p
            variants={fadeUp}
            custom={0.5}
            className="section-label mb-6"
          >
            AI Assistant
          </motion.p>

          <motion.h1
            variants={fadeUp}
            custom={1}
            data-testid="hero-heading"
            className="font-cabinet text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-white mb-8"
          >
            Meet Friday.
            <br />
            <span className="text-[#A3A3A3]">Your Intelligent</span>
            <br />
            Companion.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={1.5}
            data-testid="hero-description"
            className="text-base md:text-lg text-[#A3A3A3] max-w-xl mb-12 leading-relaxed"
          >
            Engineered for precision. Designed for speed. Friday understands context,
            anticipates needs, and delivers answers with uncompromising accuracy.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={2}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#features"
              data-testid="hero-cta-primary"
              className="btn-primary inline-flex items-center gap-3"
            >
              Experience Friday
              <ArrowRight size={16} />
            </a>
            <a
              href="#features"
              data-testid="hero-cta-secondary"
              className="btn-secondary inline-flex items-center gap-3"
            >
              Explore Features
            </a>
          </motion.div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          data-testid="hero-stats"
          className="mt-20 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: "0.3s", label: "Avg Response Time" },
            { value: "99.9%", label: "Uptime Guaranteed" },
            { value: "50+", label: "Integrations" },
            { value: "10M+", label: "Conversations" },
          ].map((stat) => (
            <div key={stat.label} data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="font-cabinet text-3xl md:text-4xl text-white tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs tracking-[0.15em] uppercase text-[#A3A3A3] mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
