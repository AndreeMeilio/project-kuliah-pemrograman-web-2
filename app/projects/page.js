"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "VinciVision AI",
    category: "Artificial Intelligence",
    description: "AI-powered Renaissance artwork analysis platform.",
  },

  {
    id: 2,
    title: "Chronos Archive",
    category: "Data Visualization",
    description: "Interactive historical timeline explorer.",
  },

  {
    id: 3,
    title: "Artefact Scanner",
    category: "Digital Preservation",
    description: "3D scanning and archival management.",
  },

  {
    id: 4,
    title: "Medici Knowledge Graph",
    category: "Knowledge Engineering",
    description: "Historical relationship intelligence system.",
  },
];

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main className="projects-page">
      {/* HERO */}

      <section className="projects-hero">
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
        >
          <h1>Renaissance Technology Projects</h1>

          <p>
            Discover our innovative software solutions for historical analysis,
            cultural preservation, and digital humanities research.
          </p>
        </motion.div>
      </section>

      {/* PROJECTS */}

      <section className="projects-grid">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            className="project-card"
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.97,
            }}
            onClick={() => setSelectedProject(project)}
          >
            <h3>{project.title}</h3>

            <span>{project.category}</span>

            <p>{project.description}</p>

            <button>View Details</button>
          </motion.div>
        ))}
      </section>

      {/* TECHNOLOGY */}

      <section className="tech-stack">
        <h2>Technologies We Use</h2>

        <div className="stack-grid">
          <div>Machine Learning</div>
          <div>Computer Vision</div>
          <div>Knowledge Graph</div>
          <div>Big Data Analytics</div>
          <div>Cloud Computing</div>
          <div>Digital Archiving</div>
        </div>
      </section>

      {/* IMPACT */}

      <section className="impact">
        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          className="impact-card"
        >
          <h2>250+</h2>
          <p>Artworks Analyzed</p>
        </motion.div>

        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          className="impact-card"
        >
          <h2>50+</h2>
          <p>Institution Partners</p>
        </motion.div>

        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          className="impact-card"
        >
          <h2>20K+</h2>
          <p>Historical Records</p>
        </motion.div>
      </section>

      {/* MODAL */}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-overlay"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal"
              initial={{
                scale: 0.8,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.8,
                opacity: 0,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2>{selectedProject.title}</h2>

              <p>{selectedProject.description}</p>

              <p>
                This platform combines Renaissance historical datasets, machine
                learning, and interactive visualization technologies.
              </p>

              <button onClick={() => setSelectedProject(null)}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
