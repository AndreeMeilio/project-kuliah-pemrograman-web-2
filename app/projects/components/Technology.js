"use client";

import { motion } from "framer-motion";

import {
  Code2,
  Database,
  Server,
  Brain,
  Cloud,
  Boxes,
  Workflow,
  Cpu,
} from "lucide-react";

const technologies = [
  {
    title: "Machine Learning Art Analyzer",
    description:
      "An advanced AI system capable of identifying artistic styles, visual patterns, and influences across Renaissance artworks. It assists researchers in discovering connections that may not be immediately visible through manual observation.",
    icon: "🎨",
  },

  {
    title: "Historical Knowledge Graph",
    description:
      "A relationship-mapping engine that connects historical figures, events, locations, and artifacts into an interactive network. This technology helps researchers uncover hidden links within historical datasets.",
    icon: "🕸️",
  },

  {
    title: "Digital Archive Intelligence",
    description:
      "A smart archival system designed to organize, classify, and retrieve historical documents efficiently. It enables institutions to manage large collections while maintaining accessibility and preservation standards.",
    icon: "📚",
  },

  {
    title: "Artifact Classification AI",
    description:
      "A computer vision solution that automatically categorizes historical artifacts based on visual characteristics and metadata. The system significantly reduces manual cataloging efforts.",
    icon: "🏺",
  },

  {
    title: "Historical Document OCR",
    description:
      "An optical character recognition platform trained to process historical manuscripts and handwritten texts. It converts physical records into searchable and analyzable digital formats.",
    icon: "📜",
  },

  {
    title: "Renaissance Pattern Recognition",
    description:
      "An analytical engine that identifies recurring artistic motifs, architectural elements, and stylistic signatures within Renaissance-era works. This technology supports comparative historical studies.",
    icon: "🏛️",
  },

  {
    title: "Predictive Restoration Engine",
    description:
      "AI-assisted restoration technology that helps estimate missing visual elements and potential restoration outcomes. It provides restoration teams with data-driven recommendations before intervention.",
    icon: "🛠️",
  },

  {
    title: "Cultural Data Analytics",
    description:
      "A business intelligence platform tailored for museums and cultural institutions. It transforms visitor, collection, and research data into actionable insights through advanced visual analytics.",
    icon: "📊",
  },
];

export default function TechnologySection() {
  return (
    <section className="technology-section">
      <div className="technology-header">
        <span className="section-label">TECHNOLOGIES WE OFFER</span>

        <h2>Building Historical Intelligence with Modern Technology</h2>

        <p>
          Our solutions combine cutting-edge software engineering, artificial
          intelligence, and cloud infrastructure to transform historical data
          into actionable insights.
        </p>
      </div>

      <div className="technology-grid">
        {technologies.map((tech, index) => (
          <motion.div
            key={index}
            className="technology-card"
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: index * 0.05,
            }}
            whileHover={{
              y: -8,
            }}
          >
            <div className="technology-icon">{tech.icon}</div>

            <h3>{tech.title}</h3>

            <p>{tech.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
