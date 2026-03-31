import React from "react";
import { motion } from "framer-motion";
import { Zap, Brain, Shield, Globe, MessageSquare, Layers } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const features = [
  {
    icon: Brain,
    title: "Contextual Intelligence",
    description:
      "Friday remembers your conversations, learns your preferences, and delivers responses that grow smarter over time.",
    span: "col-span-12 md:col-span-7",
    type: "text",
  },
  {
    title: "Lightning Fast",
    span: "col-span-12 md:col-span-5",
    type: "image",
    image: "https://images.unsplash.com/photo-1625685554501-2826cbcf0529?w=800&h=600&fit=crop",
  },
  {
    title: "Natural Conversations",
    span: "col-span-12 md:col-span-4",
    type: "image",
    image: "https://images.pexels.com/photos/17370583/pexels-photo-17370583.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "End-to-end encryption, SOC 2 compliance, and zero data retention policies ensure your conversations remain private.",
    span: "col-span-12 md:col-span-4",
    type: "text",
  },
  {
    icon: Globe,
    title: "Multilingual",
    description:
      "Communicate in over 40 languages with native-level fluency and cultural awareness.",
    span: "col-span-12 md:col-span-4",
    type: "text",
  },
  {
    icon: Zap,
    title: "Instant Actions",
    description:
      "From scheduling meetings to analyzing data, Friday executes tasks in real-time without leaving the conversation.",
    span: "col-span-12 md:col-span-6",
    type: "text",
  },
  {
    icon: MessageSquare,
    title: "Multi-Platform",
    description:
      "Seamless integration across Slack, Teams, WhatsApp, and your custom applications via a simple API.",
    span: "col-span-12 md:col-span-3",
    type: "text",
  },
  {
    icon: Layers,
    title: "Custom Workflows",
    description:
      "Build automated workflows that chain complex actions together with a visual builder.",
    span: "col-span-12 md:col-span-3",
    type: "text",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      data-testid="features-section"
      className="bg-[#050505] px-6 md:px-12 lg:px-24 py-20 lg:py-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="mb-16"
      >
        <p className="section-label mb-4">Capabilities</p>
        <h2
          data-testid="features-heading"
          className="font-cabinet text-4xl sm:text-5xl tracking-tight text-white"
        >
          Engineered for
          <br />
          <span className="text-[#A3A3A3]">Performance</span>
        </h2>
      </motion.div>

      <div className="bento-grid">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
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
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
            data-testid={`feature-card-${index}`}
            className={`bento-card ${feature.span} ${
              feature.type === "image" ? "feature-image-card min-h-[280px]" : "p-8 md:p-12"
            }`}
          >
            {feature.type === "text" ? (
              <>
                {feature.icon && (
                  <feature.icon
                    size={28}
                    className="text-[#FF2800] mb-6"
                    strokeWidth={1.5}
                  />
                )}
                <h3
                  data-testid={`feature-title-${index}`}
                  className="font-cabinet text-xl sm:text-2xl text-white mb-3 tracking-tight"
                >
                  {feature.title}
                </h3>
                <p className="text-sm md:text-base text-[#A3A3A3] leading-relaxed">
                  {feature.description}
                </p>
              </>
            ) : (
              <>
                <img
                  src={feature.image}
                  alt={feature.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="font-cabinet text-xl text-white tracking-tight">
                    {feature.title}
                  </h3>
                </div>
              </>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
