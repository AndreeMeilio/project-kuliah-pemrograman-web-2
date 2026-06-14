"use client";

import Marquee from "react-fast-marquee";

const testimonials = [
  {
    quote:
      "Rinascimento Technology transformed thousands of fragmented historical records into a structured and searchable knowledge base.",
    author: "Dr. Isabella Moretti",
    role: "Florence Heritage Institute",
  },

  {
    quote:
      "Their machine learning platform revealed artistic relationships that would have taken years to discover manually.",
    author: "Prof. Lorenzo Bianchi",
    role: "European Art Research Center",
  },

  {
    quote:
      "The combination of cultural expertise and technical innovation is exceptional.",
    author: "Sophia Ricci",
    role: "Museum Technology Alliance",
  },

  {
    quote:
      "Their OCR technology dramatically improved accessibility to our archives.",
    author: "Marco Valentini",
    role: "Digital Humanities Lab",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="home-testimonials">
      <div className="testimonial-header">
        <span className="section-label">TESTIMONIALS</span>

        <h2>Trusted by Historians, Researchers, and Institutions</h2>
      </div>

      <Marquee speed={40} pauseOnHover>
        {testimonials.map((item, index) => (
          <div key={index} className="testimonial-card">
            <p>"{item.quote}"</p>

            <h4>{item.author}</h4>

            <span>{item.role}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
