"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="home-page">
      {/* HERO */}

      <section className="hero">
        <div className="hero-overlay" />

        <motion.div
          className="hero-content"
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
          <h1>Preserving Renaissance Intelligence Through Modern Technology</h1>

          <p>
            We build innovative software solutions that help museums,
            researchers, and institutions analyze and preserve Renaissance
            history.
          </p>

          <div className="hero-buttons">
            <Link href="/projects" className="gold-btn">
              Explore Projects
            </Link>

            <Link href="/about" className="outline-btn">
              Learn More
            </Link>
          </div>
        </motion.div>
      </section>

      {/* SERVICES */}

      <section className="services">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Our Expertise
        </motion.h2>

        <div className="service-grid">
          <motion.div
            whileHover={{
              y: -10,
            }}
            className="service-card"
          >
            <h3>Artwork Analysis</h3>

            <p>AI-powered Renaissance painting authentication and analysis.</p>
          </motion.div>

          <motion.div
            whileHover={{
              y: -10,
            }}
            className="service-card"
          >
            <h3>Historical Visualization</h3>

            <p>Interactive timelines and historical event mapping.</p>
          </motion.div>

          <motion.div
            whileHover={{
              y: -10,
            }}
            className="service-card"
          >
            <h3>Digital Preservation</h3>

            <p>Modern archival systems for historical records and artifacts.</p>
          </motion.div>
        </div>
      </section>

      {/* WHY US */}

      <section className="why-us">
        <motion.div
          initial={{
            x: -100,
            opacity: 0,
          }}
          whileInView={{
            x: 0,
            opacity: 1,
          }}
          viewport={{ once: true }}
        >
          <h2>Why Rinascimento Technology?</h2>

          <p>
            Combining software engineering, machine learning, and historical
            research into one intelligent ecosystem.
          </p>
        </motion.div>
      </section>

      {/* FEATURED PROJECTS */}

      <section className="featured-projects">
        <h2>Featured Projects</h2>

        <div className="project-preview-grid">
          <motion.div
            whileHover={{
              scale: 1.03,
            }}
            className="preview-card"
          >
            <h3>VinciVision AI</h3>
            <p>Artwork Intelligence Platform</p>
          </motion.div>

          <motion.div
            whileHover={{
              scale: 1.03,
            }}
            className="preview-card"
          >
            <h3>Chronos Archive</h3>
            <p>Historical Timeline Explorer</p>
          </motion.div>

          <motion.div
            whileHover={{
              scale: 1.03,
            }}
            className="preview-card"
          >
            <h3>Artefact Scanner</h3>
            <p>Digital Preservation Platform</p>
          </motion.div>
        </div>
      </section>

      {/* IMPACT */}

      <section className="impact-section">
        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          className="impact-box"
        >
          <h2>250+</h2>
          <p>Digitized Artworks</p>
        </motion.div>

        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          className="impact-box"
        >
          <h2>50+</h2>
          <p>Research Partners</p>
        </motion.div>

        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          className="impact-box"
        >
          <h2>20K+</h2>
          <p>Historical Records</p>
        </motion.div>
      </section>

      {/* CTA */}

      <section className="cta">
        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
        >
          <h2>Discover The Future Of Historical Intelligence</h2>

          <p>
            Explore how technology can unlock the knowledge of Renaissance
            Italy.
          </p>

          <Link href="/contact" className="gold-btn">
            Contact Us
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
