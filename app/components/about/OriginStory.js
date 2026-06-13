"use client";

import { motion } from "framer-motion";

export default function OriginStory() {
  return (
    <section className="origin-story">
      <motion.div
        className="story-image"
        initial={{
          opacity: 0,
          x: -50,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{ once: true }}
      >
        <img src="/images/origin-story.jpg" alt="Origin Story" />
      </motion.div>

      <motion.div
        className="story-content"
        initial={{
          opacity: 0,
          x: 50,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{ once: true }}
      >
        <span className="section-label">OUR STORY</span>

        <h2>Inspired by an Era That Changed Human History</h2>
        <br />
        <p>Rinascimento Technology began with a simple question:</p>
        <blockquote>
          "What if we could explore the Renaissance using the power of modern
          software?"
        </blockquote>
        <br />

        <p>
          Our founders, a team of software engineers, researchers, and history
          enthusiasts, recognized that countless Renaissance artworks,
          manuscripts, and historical records remained difficult to analyze
          using traditional methods.
        </p>
        <br />

        <p>
          By combining machine learning, visualization technologies, and digital
          preservation systems, we created tools that help museums,
          universities, and researchers unlock historical knowledge faster than
          ever before.
        </p>
      </motion.div>
    </section>
  );
}
