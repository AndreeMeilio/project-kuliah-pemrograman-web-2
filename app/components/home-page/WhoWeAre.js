"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function AboutPreview() {
  return (
    <section className="about-preview">
      <div className="about-preview-container">
        {/* IMAGE */}

        <motion.div
          className="about-preview-image"
          initial={{
            opacity: 0,
            x: -50,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
          }}
        >
          <Image
            src="/images/about-preview.jpg"
            alt="Renaissance Artwork"
            width={700}
            height={700}
          />
        </motion.div>

        {/* CONTENT */}

        <motion.div
          className="about-preview-content"
          initial={{
            opacity: 0,
            x: 50,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
          }}
        >
          <span className="section-label">WHO WE ARE</span>

          <h2>Preserving Renaissance Heritage Through Technology</h2>

          <p>
            Rinascimento Technology is a technology company dedicated to
            transforming historical research into digital intelligence. By
            combining artificial intelligence, data analytics, and cultural
            expertise, we help museums, researchers, and institutions unlock
            deeper insights from Renaissance history and artistic heritage.
          </p>

          <div className="about-highlights">
            <div className="highlight-card">
              <h3>AI-Powered</h3>
              <span>Analysis</span>
            </div>

            <div className="highlight-card">
              <h3>Digital</h3>
              <span>Preservation</span>
            </div>

            <div className="highlight-card">
              <h3>Research</h3>
              <span>Intelligence</span>
            </div>
          </div>

          <Link href="/about" className="about-btn">
            Learn More About Us
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
