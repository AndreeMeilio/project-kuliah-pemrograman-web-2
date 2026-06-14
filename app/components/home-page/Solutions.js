"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Brain,
  Archive,
  Network,
  ScanSearch,
  FileSearch,
  BarChart3,
  X,
} from "lucide-react";

const solutions = [
  {
    icon: <Brain />,
    title: "Machine Learning Art Analysis",
    short: "AI-powered analysis of Renaissance artworks.",
    full: "Advanced machine learning models capable of identifying artistic styles, visual patterns, and influences across Renaissance paintings.",
  },

  {
    icon: <Archive />,
    title: "Digital Archive Intelligence",
    short: "Smart archival management for historical records.",
    full: "A centralized platform for organizing, preserving, and accessing historical documents efficiently.",
  },

  {
    icon: <Network />,
    title: "Historical Knowledge Graph",
    short: "Connect people, places, and events.",
    full: "Interactive knowledge graph technology that reveals hidden relationships across historical datasets.",
  },

  {
    icon: <ScanSearch />,
    title: "Artifact Classification AI",
    short: "Automatic artifact identification.",
    full: "Computer vision technology that categorizes artifacts using image recognition and metadata analysis.",
  },

  {
    icon: <FileSearch />,
    title: "Historical Document OCR",
    short: "Convert manuscripts into digital assets.",
    full: "OCR models specifically optimized for historical texts and handwritten documents.",
  },

  {
    icon: <BarChart3 />,
    title: "Cultural Data Analytics",
    short: "Insights for museums and institutions.",
    full: "Transform visitor, collection, and research data into actionable intelligence.",
  },
];

export default function SolutionsSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="solutions-section">
      <div className="solutions-header">
        <span className="section-label">OUR SOLUTIONS</span>

        <h2>Historical Intelligence Solutions</h2>

        <p>
          Combining artificial intelligence, cultural expertise, and software
          engineering to unlock the full value of historical knowledge.
        </p>
      </div>

      <div className="solutions-grid">
        {solutions.map((solution, index) => (
          <motion.div
            key={index}
            className="solution-card"
            whileHover={{
              y: -10,
            }}
          >
            <div className="solution-icon">{solution.icon}</div>

            <h3>{solution.title}</h3>

            <p>{solution.short}</p>

            <button onClick={() => setSelected(solution)}>Learn More</button>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="solution-modal"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
          >
            <motion.div
              className="modal-content"
              initial={{
                scale: 0.9,
              }}
              animate={{
                scale: 1,
              }}
            >
              <button className="close-btn" onClick={() => setSelected(null)}>
                <X />
              </button>

              <h3>{selected.title}</h3>

              <p>{selected.full}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
