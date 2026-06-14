"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "250+",
    label: "Digitized Artworks",
  },
  {
    value: "50+",
    label: "Research Partners",
  },
  {
    value: "20K+",
    label: "Historical Records",
  },
  {
    value: "12",
    label: "Technology Platforms",
  },
];

export default function Achievements() {
  return (
    <section className="achievements">
      <div className="section-header">
        <span className="section-label">OUR IMPACT</span>

        <h2>Trusted by Researchers and Institutions</h2>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            className="stat-card"
            whileHover={{
              y: -10,
            }}
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
          >
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
