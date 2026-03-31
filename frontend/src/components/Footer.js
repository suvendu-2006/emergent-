import React from "react";
import { motion } from "framer-motion";

const footerLinks = [
  {
    title: "Product",
    links: ["Features", "Integrations", "API Docs", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Press"],
  },
  {
    title: "Resources",
    links: ["Documentation", "Community", "Support", "Status"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security", "Cookies"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const Footer = () => {
  return (
    <footer
      data-testid="footer-section"
      className="bg-[#050505] border-t border-white/10"
    >
      {/* CTA Band */}
      <div className="px-6 md:px-12 lg:px-24 py-20 lg:py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <div>
            <h2
              data-testid="footer-cta-heading"
              className="font-cabinet text-3xl sm:text-4xl md:text-5xl tracking-tight text-white"
            >
              Ready to meet Friday?
            </h2>
            <p className="text-[#A3A3A3] text-base mt-3 max-w-md">
              Start your free trial today. No credit card required.
            </p>
          </div>
          <a
            href="#hero"
            data-testid="footer-cta-button"
            className="btn-primary inline-flex items-center gap-3 shrink-0"
          >
            Start Free Trial
          </a>
        </motion.div>
      </div>

      {/* Links Grid */}
      <div className="px-6 md:px-12 lg:px-24 pb-16 pt-8 border-t border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-20">
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4
                data-testid={`footer-group-${group.title.toLowerCase()}`}
                className="text-xs font-semibold tracking-[0.2em] uppercase text-white mb-5"
              >
                {group.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      data-testid={`footer-link-${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-sm text-[#A3A3A3] hover:text-white transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p
            data-testid="footer-copyright"
            className="text-xs text-[#A3A3A3]"
          >
            &copy; {new Date().getFullYear()} Friday AI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" data-testid="footer-social-x" className="text-[#A3A3A3] hover:text-white text-xs tracking-wider uppercase transition-colors">
              X
            </a>
            <a href="#" data-testid="footer-social-linkedin" className="text-[#A3A3A3] hover:text-white text-xs tracking-wider uppercase transition-colors">
              LinkedIn
            </a>
            <a href="#" data-testid="footer-social-github" className="text-[#A3A3A3] hover:text-white text-xs tracking-wider uppercase transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Massive FRIDAY text */}
      <div className="overflow-hidden pb-4">
        <div
          data-testid="footer-massive-text"
          className="footer-massive-text text-center whitespace-nowrap"
        >
          FRIDAY
        </div>
      </div>
    </footer>
  );
};

export default Footer;
