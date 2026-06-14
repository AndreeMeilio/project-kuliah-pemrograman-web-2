"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ProjectsShowcase() {
  const [filter, setFilter] = useState("All");
  const projects = [
    {
      id: 1,
      title: "Renaissance Artwork Analyzer",
      category: "AI",
      image: "/projects/project-1.jpg",
      description:
        "An AI-powered platform designed to analyze Renaissance paintings through advanced computer vision and machine learning techniques. The system helps researchers identify artistic patterns, stylistic influences, and similarities between artworks from different periods. By automating large-scale visual analysis, historians can uncover insights that would otherwise require extensive manual investigation.",
      technologies: ["Next.js", "Python", "TensorFlow"],
    },

    {
      id: 2,
      title: "Digital Archive Platform",
      category: "Archive",
      image: "/projects/project-2.jpg",
      description:
        "A cloud-based digital preservation system created to store, organize, and protect historical manuscripts and cultural records. The platform provides secure access, advanced search capabilities, and long-term archival management for institutions. Its goal is to ensure that valuable historical resources remain accessible for future generations.",
      technologies: ["React", "Node.js", "MongoDB"],
    },

    {
      id: 3,
      title: "Historical Analytics Dashboard",
      category: "Analytics",
      image: "/projects/project-3.jpg",
      description:
        "An interactive analytics dashboard that transforms historical datasets into meaningful visual insights. Researchers can explore trends, compare time periods, and identify patterns through dynamic charts and visualizations. The platform simplifies the interpretation of complex historical information for both academics and institutions.",
      technologies: ["Next.js", "PostgreSQL", "D3"],
    },

    {
      id: 4,
      title: "Research Knowledge Graph",
      category: "Research",
      image: "/projects/project-4.jpg",
      description:
        "A knowledge graph platform that maps relationships between historical figures, locations, events, and cultural artifacts. By connecting large volumes of research data, the system enables historians to discover hidden relationships and contextual insights. The project supports collaborative research and advanced historical exploration.",
      technologies: ["Neo4j", "Python"],
    },

    {
      id: 5,
      title: "Artifact Classification AI",
      category: "AI",
      image: "/projects/project-5.jpg",
      description:
        "A computer vision solution developed to classify and categorize historical artifacts with high accuracy. The platform assists museums and researchers in managing extensive collections while reducing the time required for manual classification. Its AI models continuously improve as additional artifact data becomes available.",
      technologies: ["TensorFlow", "OpenCV"],
    },

    {
      id: 6,
      title: "Museum Insight Platform",
      category: "Analytics",
      image: "/projects/project-6.jpg",
      description:
        "A comprehensive analytics platform designed to help museums understand visitor behavior and collection performance. Through data visualization and reporting tools, institutions can identify popular exhibits, optimize visitor experiences, and make informed strategic decisions. The platform bridges cultural heritage management with modern data-driven practices.",
      technologies: ["React", "Node.js"],
    },
  ];

  const categories = ["All", "AI", "Analytics", "Archive", "Research"];

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="projects-section">
      <div className="projects-header">
        <span className="section-label">OUR WORK</span>

        <h2>Projects That Bring History To Life</h2>
      </div>

      {/* GRID */}

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            className="project-card"
            whileHover={{
              y: -10,
            }}
          >
            <div className="card-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <button>View Details</button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
