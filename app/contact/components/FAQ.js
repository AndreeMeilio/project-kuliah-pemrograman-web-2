"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqData = [
  {
    question: "What services does Rinascimento Technology provide?",
    answer:
      "Rinascimento Technology specializes in historical intelligence solutions, digital preservation systems, and AI-powered research tools. Our platforms help museums, universities, and cultural institutions analyze historical artifacts and records more efficiently. We combine software engineering, data analytics, and artificial intelligence to transform historical knowledge into actionable insights.",
  },

  {
    question: "Who are your typical clients?",
    answer:
      "Our clients include museums, universities, research centers, cultural heritage organizations, and governmental institutions. We also collaborate with independent historians and restoration experts. Each solution is tailored to meet the specific needs of the organization we work with.",
  },

  {
    question: "Can your technology analyze Renaissance artworks?",
    answer:
      "Yes, our AI-driven systems are designed to assist in artwork analysis and classification. They can help identify patterns, compare visual elements, and organize large collections of historical artworks. While technology supports the process, expert historians and researchers remain essential in validating findings.",
  },

  {
    question: "Do you provide custom software development?",
    answer:
      "Absolutely. Every institution has unique requirements, and we understand that one solution does not fit all. Our team develops custom platforms, dashboards, and analytical tools that align with each client's objectives and workflows.",
  },

  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines depend on the complexity and scope of the requested solution. Smaller projects may take a few weeks, while enterprise-level platforms can require several months of development. During the planning stage, we provide a detailed roadmap and estimated delivery schedule.",
  },

  {
    question: "How do you ensure data security and privacy?",
    answer:
      "Data security is a fundamental part of every project we build. We implement industry-standard security practices, secure authentication systems, and encrypted data storage. Our development process also includes regular testing to ensure the protection of sensitive historical and institutional data.",
  },

  {
    question: "How can I start working with Rinascimento Technology?",
    answer:
      "The easiest way is to contact us using the form above. Our team will review your inquiry and schedule an initial consultation to better understand your goals. From there, we can discuss requirements, project scope, and the most suitable solution for your organization.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-header">
        <span className="section-label">FREQUENTLY ASKED QUESTIONS</span>

        <h2>Everything You Need to Know</h2>

        <p>
          Find answers to the most common questions about our services,
          technologies, and collaboration process.
        </p>
      </div>

      <div className="faq-container">
        {faqData.map((faq, index) => (
          <div
            key={index}
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
          >
            <button
              className="faq-question"
              onClick={() => toggleAccordion(index)}
            >
              <span>{faq.question}</span>

              {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
            </button>

            <div
              className={`faq-answer ${activeIndex === index ? "show" : ""}`}
            >
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
