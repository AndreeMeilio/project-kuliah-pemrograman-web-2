"use client";

import { motion } from "framer-motion";

const partners = [
  "Florence Heritage Institute",
  "European Museum Network",
  "Renaissance Research Center",
  "Digital Humanities Lab",
  "Historical Preservation Society",
  "Cultural Analytics Institute",
  "Italian Art Foundation",
  "Museum Technology Alliance",
];

export default function TrustedPartners() {
  return (
    <section className="trusted-partners">
      <div className="partners-header">
        <span className="section-label">TRUSTED PARTNERS</span>

        <h2>Trusted by Museums, Universities, and Cultural Institutions</h2>

        <p>
          Our technologies support historical preservation, research
          initiatives, and cultural innovation projects across the world.
        </p>
      </div>

      <div className="partners-grid">
        {partners.map((partner, index) => (
          <motion.div
            key={index}
            className="partner-card"
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.4,
              delay: index * 0.05,
            }}
          >
            <div className="partner-logo">
              {partner
                .split(" ")
                .map((word) => word[0])
                .slice(0, 3)
                .join("")}
            </div>

            <span>{partner}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
