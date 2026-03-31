import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "James Chen",
    role: "CTO, Nexus Technologies",
    avatar: "https://images.pexels.com/photos/5349053/pexels-photo-5349053.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
    quote:
      "Friday transformed our customer support entirely. Response times dropped by 80% and satisfaction scores hit an all-time high. It's not just an AI — it's a competitive advantage.",
    rating: 5,
  },
  {
    name: "Sarah Mitchell",
    role: "VP of Operations, Kairos Capital",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    quote:
      "We've tried every AI assistant on the market. Friday is the only one that truly understands nuance. The contextual memory alone saves our team 15 hours per week.",
    rating: 5,
  },
  {
    name: "Marcus Wright",
    role: "Founder, Velocity Labs",
    avatar: "https://images.pexels.com/photos/7366187/pexels-photo-7366187.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
    quote:
      "Integrating Friday into our workflow was seamless. The API is elegant, the documentation is world-class, and the performance is absolutely relentless.",
    rating: 5,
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

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="bg-[#050505] px-6 md:px-12 lg:px-24 py-20 lg:py-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="mb-16"
      >
        <p className="section-label mb-4">Testimonials</p>
        <h2
          data-testid="testimonials-heading"
          className="font-cabinet text-4xl sm:text-5xl tracking-tight text-white"
        >
          Trusted by
          <br />
          <span className="text-[#A3A3A3]">Industry Leaders</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-white/10">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.8,
                  delay: index * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
            data-testid={`testimonial-card-${index}`}
            className="testimonial-card bg-[#0A0A0A] p-8 md:p-12 flex flex-col justify-between"
          >
            <div>
              <div className="flex gap-1 mb-8">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-[#FF2800] text-[#FF2800]"
                  />
                ))}
              </div>
              <p
                data-testid={`testimonial-quote-${index}`}
                className="text-base md:text-lg text-[#A3A3A3] leading-relaxed mb-10"
              >
                {testimonial.quote}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                loading="lazy"
                className="w-12 h-12 object-cover grayscale"
                style={{ clipPath: "circle(50%)" }}
              />
              <div>
                <div
                  data-testid={`testimonial-name-${index}`}
                  className="text-sm font-semibold text-white"
                >
                  {testimonial.name}
                </div>
                <div className="text-xs text-[#A3A3A3] mt-0.5">
                  {testimonial.role}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
