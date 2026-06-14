"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";

const statistics = [
  {
    value: 25000,
    suffix: "+",
    label: "Historical Records",
    description: "Digitized and processed historical documents.",
  },

  {
    value: 500,
    suffix: "+",
    label: "Artworks Analyzed",
    description: "AI-assisted analysis of Renaissance masterpieces.",
  },

  {
    value: 120,
    suffix: "+",
    label: "Research Projects",
    description: "Collaborative initiatives across museums and universities.",
  },

  {
    value: 15,
    suffix: "+",
    label: "Years of Expertise",
    description: "Delivering innovation for cultural heritage preservation.",
  },
];

export default function StatisticsSection() {
  return (
    <section className="statistics-section">
      <div className="statistics-header">
        <span className="section-label">OUR IMPACT</span>

        <h2>Preserving History Through Innovation</h2>

        <p>
          Every dataset, artwork, and document we process contributes to a
          deeper understanding of humanity’s cultural heritage.
        </p>
      </div>

      <div className="statistics-grid">
        {statistics.map((item, index) => (
          <motion.div
            key={index}
            className="stat-card"
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
          >
            <h3>
              <CountUp end={item.value} duration={2.5} />
              {item.suffix}
            </h3>

            <h4>{item.label}</h4>

            <p>{item.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="statistics-footer"
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
        }}
      >
        <p>
          Transforming centuries of historical knowledge into actionable digital
          intelligence.
        </p>
      </motion.div>
    </section>
  );
}
