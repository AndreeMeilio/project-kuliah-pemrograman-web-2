"use client";

import { motion } from "framer-motion";

export default function CTAButton({ text, onClick }) {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.95,
      }}
      onClick={onClick}
      className="cta-btn"
    >
      {text}
    </motion.button>
  );
}
