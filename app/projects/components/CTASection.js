"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="projects-cta">
      <div className="cta-overlay" />

      <motion.div
        className="cta-content"
        initial={{
          opacity: 0,
          y: 50,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 0.7,
        }}
      >
        <span className="section-label">START YOUR JOURNEY</span>

        <h2>
          Ready to Preserve the Past
          <br />
          and Build the Future?
        </h2>

        <p>
          Partner with Rinascimento Technology to transform historical
          knowledge, cultural heritage, and Renaissance research into
          intelligent digital experiences powered by modern technology.
        </p>

        <div className="cta-buttons">
          <Link href="/contact" className="primary-btn">
            Contact Us
            <ArrowRight size={18} />
          </Link>

          <Link href="/about" className="secondary-btn">
            Learn More
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
