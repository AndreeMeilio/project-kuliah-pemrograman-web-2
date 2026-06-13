"use client";

import { motion } from "framer-motion";

const values = [
  {
    title: "Innovation",
    desc: "Inspired by Renaissance inventors and thinkers.",
  },
  {
    title: "Preservation",
    desc: "Protecting cultural heritage through technology.",
  },
  {
    title: "Knowledge",
    desc: "Making history more accessible and understandable.",
  },
  {
    title: "Collaboration",
    desc: "Uniting researchers, historians, and engineers.",
  },
];

export default function CoreValues() {
  return (
    <section className="core-values">
      <div className="section-header">
        <span className="section-label">OUR VALUES</span>

        <h2>Principles That Guide Every Decision</h2>
      </div>

      <div className="values-grid">
        {values.map((value) => (
          <motion.div
            key={value.title}
            className="value-card"
            whileHover={{
              scale: 1.03,
            }}
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
          >
            <h3>{value.title}</h3>
            <p>{value.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
