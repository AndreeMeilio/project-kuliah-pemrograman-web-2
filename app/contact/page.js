"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <main className="contact-page">
        {/* HERO */}

        <section className="contact-hero">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Contact Our Team</h1>

            <p>
              Collaborate with historians, software engineers, and digital
              preservation specialists.
            </p>
          </motion.div>
        </section>

        {/* CONTACT SECTION */}

        <section className="contact-section">
          <motion.div
            className="contact-info"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>Get In Touch</h2>

            <p>We'd love to hear about your project.</p>

            <div className="info-card">
              <h3>Email</h3>
              <p>research@rinascimento.com</p>
            </div>

            <div className="info-card">
              <h3>Phone</h3>
              <p>+39 055 123456</p>
            </div>

            <div className="info-card">
              <h3>Office</h3>
              <p>Florence, Italy</p>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <input type="text" placeholder="Your Name" />

            <input type="email" placeholder="Your Email" />

            <input type="text" placeholder="Organization" />

            <textarea rows="6" placeholder="Tell us about your project..." />

            <button type="submit">Send Message</button>
          </motion.form>
        </section>

        {/* OFFICES */}

        <section className="offices">
          <h2>Global Presence</h2>

          <div className="office-grid">
            <motion.div
              className="office-card"
              whileHover={{
                y: -10,
              }}
            >
              <h3>Florence</h3>
              <p>Historical Research Center</p>
            </motion.div>

            <motion.div
              className="office-card"
              whileHover={{
                y: -10,
              }}
            >
              <h3>Rome</h3>
              <p>Digital Preservation Lab</p>
            </motion.div>

            <motion.div
              className="office-card"
              whileHover={{
                y: -10,
              }}
            >
              <h3>Milan</h3>
              <p>Software Engineering Hub</p>
            </motion.div>
          </div>
        </section>

        {/* CTA */}

        <section className="consultation">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
            <h2>Schedule a Consultation</h2>

            <p>
              Discuss your historical analysis project with our specialists.
            </p>

            <button onClick={() => setOpenModal(true)} className="consult-btn">
              Book Consultation
            </button>
          </motion.div>
        </section>
      </main>

      {openModal && (
        <div className="modal-overlay" onClick={() => setOpenModal(false)}>
          <motion.div
            className="modal"
            initial={{
              scale: 0.7,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0.7,
              opacity: 0,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Consultation Request</h2>

            <p>
              Thank you for your interest. Our team will contact you within 24
              hours regarding your inquiry.
            </p>

            <button onClick={() => setOpenModal(false)}>Close</button>
          </motion.div>
        </div>
      )}
    </>
  );
}
