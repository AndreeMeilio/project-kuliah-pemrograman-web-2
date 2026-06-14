"use client";

import { motion } from "framer-motion";

export default function HeroContact() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-overlay" />

      <motion.div
        className="contact-hero-content"
        initial={{
          opacity: 0,
          y: 50,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
      >
        <span className="contact-label">CONTACT RINASCIMENTO TECHNOLOGY</span>

        <h1>
          Let's Preserve History
          <br />
          Through Technology
        </h1>

        <p>
          Whether you're a museum, researcher, university, or cultural
          institution, our team is ready to help transform historical knowledge
          into meaningful digital experiences.
        </p>
      </motion.div>
    </section>
  );
}
