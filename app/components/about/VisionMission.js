"use client";

import { motion } from "framer-motion";

export default function VisionMission() {
  return (
    <section className="vision-mission">
      <div className="section-header">
        <span className="section-label">OUR DIRECTION</span>

        <h2>Vision & Mission</h2>

        <p>
          Inspired by the spirit of Renaissance innovation, we strive to
          transform how historical knowledge is preserved, analyzed, and shared
          through modern technology.
        </p>
      </div>

      <div className="vision-mission-grid">
        {/* Vision */}

        <motion.div
          className="vision-card"
          initial={{
            opacity: 0,
            x: -50,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
        >
          <div className="card-icon">👁️</div>

          <h3>Our Vision</h3>

          <p>
            To become the world's leading historical intelligence platform,
            empowering researchers, museums, and institutions with innovative
            digital solutions inspired by the Renaissance era.
          </p>
        </motion.div>

        {/* Mission */}

        <motion.div
          className="mission-card"
          initial={{
            opacity: 0,
            x: 50,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
        >
          <div className="card-icon">🎯</div>

          <h3>Our Mission</h3>

          <ul>
            <li>Preserve cultural heritage through digital technologies.</li>

            <li>Develop AI-powered tools for historical analysis.</li>

            <li>Improve accessibility to historical knowledge.</li>

            <li>
              Support collaboration between historians, researchers, and
              software engineers.
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
