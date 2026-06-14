"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroHome() {
  return (
    <section className="hero-home">
      <div className="hero-container">
        {/* LEFT */}

        <motion.div
          className="hero-content"
          initial={{
            opacity: 0,
            x: -50,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <span className="hero-label">HISTORICAL INTELLIGENCE PLATFORM</span>

          <h1>
            Transforming
            <span> Renaissance History </span>
            Into Digital Intelligence
          </h1>

          <p>
            Rinascimento Technology develops innovative software solutions that
            help researchers, museums, and cultural institutions preserve,
            analyze, and understand historical knowledge through modern
            technology.
          </p>

          <div className="hero-buttons">
            <Link href="/projects" className="hero-primary-btn">
              Explore Projects
              <ArrowRight size={18} />
            </Link>

            <Link href="/contact" className="hero-secondary-btn">
              Contact Us
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>50+</h3>
              <span>Research Partners</span>
            </div>

            <div>
              <h3>20K+</h3>
              <span>Historical Records</span>
            </div>

            <div>
              <h3>250+</h3>
              <span>Digitized Artworks</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          className="hero-image"
          initial={{
            opacity: 0,
            x: 50,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <Image
            src="/images/home-hero.jpg"
            alt="Renaissance Artwork"
            width={700}
            height={700}
          />
        </motion.div>
      </div>
    </section>
  );
}
