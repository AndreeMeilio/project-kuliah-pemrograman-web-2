"use client";

import { motion } from "framer-motion";

const items = [
  {
    title: "AI Research",
    description: "Advanced machine learning solutions for artwork analysis.",
  },
  {
    title: "Historical Analytics",
    description: "Data-driven approaches for understanding history.",
  },
  {
    title: "Digital Preservation",
    description: "Technology that protects cultural heritage.",
  },
];

export default function WhoWeAre() {
  return (
    <section className="who-we-are">
      <div className="section-header">
        <span className="section-label">WHO WE ARE</span>

        <h2>Bridging Technology and History</h2>
      </div>

      <div className="who-grid">
        {items.map((item) => (
          <motion.div
            key={item.title}
            className="info-card"
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
          >
            <h3>{item.title}</h3>

            <p>{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
