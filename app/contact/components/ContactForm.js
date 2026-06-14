"use client";

import { motion } from "framer-motion";

import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactFormSection() {
  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* Contact Information */}

        <motion.div
          className="contact-info-card"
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
          <span className="section-label">CONTACT DETAILS</span>

          <h2>Get In Touch</h2>

          <p>
            Reach out to our team for project inquiries, collaborations, or
            historical intelligence solutions.
          </p>

          <div className="contact-info-list">
            <div className="contact-item">
              <Mail />

              <div>
                <h4>Email</h4>
                <p>hello@rinascimento.com</p>
              </div>
            </div>

            <div className="contact-item">
              <Phone />

              <div>
                <h4>Phone</h4>
                <p>+62 000 0000 0000</p>
              </div>
            </div>

            <div className="contact-item">
              <MapPin />

              <div>
                <h4>Location</h4>
                <p>Florence, Italy</p>
              </div>
            </div>

            <div className="contact-item">
              <Clock />

              <div>
                <h4>Working Hours</h4>
                <p>Mon - Fri | 08:00 - 18:00</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}

        <motion.div
          className="contact-form-card"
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
          <h2>Send Us a Message</h2>

          <form>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="john@email.com" />
              </div>
            </div>

            <div className="form-group">
              <label>Organization</label>

              <input type="text" placeholder="Company / Institution" />
            </div>

            <div className="form-group">
              <label>Subject</label>

              <input type="text" placeholder="Project Inquiry" />
            </div>

            <div className="form-group">
              <label>Message</label>

              <textarea rows="6" placeholder="Tell us about your project..." />
            </div>

            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
