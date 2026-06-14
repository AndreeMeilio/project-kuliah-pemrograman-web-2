"use client";

const testimonials = [
  {
    name: "Museum of Florence",
    text: "Rinascimento Technology transformed how we preserve and catalog Renaissance artifacts.",
  },
  {
    name: "European Research Center",
    text: "The historical intelligence platform significantly accelerated our research workflow.",
  },
  {
    name: "Digital Heritage Institute",
    text: "An outstanding combination of modern AI and cultural preservation.",
  },
  {
    name: "Art Restoration Group",
    text: "Their analytical tools revealed insights we had never discovered before.",
  },
  {
    name: "University of Milan",
    text: "The visualization system made centuries of data accessible to students and researchers.",
  },
];

export default function Testimonials() {
  return (
    <section className="client-feedback">
      <div className="feedback-header">
        <span className="section-label">CLIENT FEEDBACK</span>

        <h2>Trusted By Researchers, Museums & Institutions</h2>
      </div>

      <div className="carousel-container">
        <div className="carousel-track">
          {[...testimonials, ...testimonials].map((item, index) => (
            <div key={index} className="testimonial-card">
              <p>"{item.text}"</p>

              <h4>{item.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
