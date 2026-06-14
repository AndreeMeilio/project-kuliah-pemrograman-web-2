"use client";

import { motion } from "framer-motion";

export default function HeroProjects() {
  return (
    <section className="projects-hero">
      <motion.div
        className="projects-hero-content"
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
        <span className="section-label">OUR PROJECTS</span>

        <h1>
          Historical Intelligence
          <br />
          Solutions in Action
        </h1>

        <h4>
          Explore our portfolio of innovative software platforms designed to
          help researchers, museums, and cultural institutions preserve,
          analyze, and understand historical knowledge through modern
          technology.
        </h4>

        <div className="hero-stats">
          <div className="hero-stat">
            <h3>12+</h3>
            <span>Platforms Built</span>
          </div>

          <div className="hero-stat">
            <h3>20K+</h3>
            <span>Historical Records</span>
          </div>

          <div className="hero-stat">
            <h3>50+</h3>
            <span>Research Partners</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
