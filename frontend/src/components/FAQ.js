import React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "What makes Friday different from other AI assistants?",
    answer:
      "Friday is built on a proprietary architecture that prioritizes contextual understanding over raw generation. Unlike conventional chatbots, Friday maintains long-term memory across sessions, understands implicit intent, and can execute multi-step workflows autonomously.",
  },
  {
    question: "How does Friday handle data privacy?",
    answer:
      "We employ end-to-end encryption, zero-retention policies, and SOC 2 Type II compliance. Your data is never used for model training. Enterprise customers can deploy Friday in their own VPC for complete data sovereignty.",
  },
  {
    question: "Can I integrate Friday with my existing tools?",
    answer:
      "Absolutely. Friday offers native integrations with 50+ platforms including Slack, Microsoft Teams, Salesforce, HubSpot, and Jira. Our REST API and SDK make custom integrations straightforward for any development team.",
  },
  {
    question: "What languages does Friday support?",
    answer:
      "Friday communicates fluently in over 40 languages with cultural awareness and regional nuance. This includes real-time translation capabilities within conversations.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes. We offer a 14-day full-access trial with no credit card required. This includes all enterprise features so you can evaluate Friday's complete capabilities before committing.",
  },
  {
    question: "How fast is Friday's response time?",
    answer:
      "Friday averages 0.3 seconds response time globally, powered by edge deployment across 40+ data centers. For enterprise customers, we guarantee sub-200ms response times via our premium infrastructure tier.",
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

const FAQ = () => {
  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="bg-[#050505] px-6 md:px-12 lg:px-24 py-20 lg:py-32"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="mb-16"
        >
          <p className="section-label mb-4">FAQ</p>
          <h2
            data-testid="faq-heading"
            className="font-cabinet text-4xl sm:text-5xl tracking-tight text-white"
          >
            Questions &
            <br />
            <span className="text-[#A3A3A3]">Answers</span>
          </h2>
        </motion.div>

        <Accordion type="single" collapsible className="faq-accordion">
          {faqItems.map((item, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.6,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
            >
              <AccordionItem
                value={`item-${index}`}
                data-testid={`faq-item-${index}`}
                className="border-b border-white/10 border-t-0"
              >
                <AccordionTrigger
                  data-testid={`faq-trigger-${index}`}
                  className="py-6 text-left font-cabinet text-lg sm:text-xl text-white hover:no-underline hover:text-[#FF2800] transition-colors duration-300 [&>svg]:hidden"
                >
                  <span className="flex-1">{item.question}</span>
                  <Plus size={20} className="faq-icon text-[#A3A3A3] shrink-0 ml-4" />
                </AccordionTrigger>
                <AccordionContent
                  data-testid={`faq-content-${index}`}
                  className="text-[#A3A3A3] text-base leading-relaxed pb-6"
                >
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
