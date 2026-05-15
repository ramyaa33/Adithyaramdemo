import React from "react";
import "./React.css";

export default function Testimonials() {
  const testimonials = [
    {
      text: "Aura is the best investment I have made. The location and amenities are excellent.",
      name: "Aravind",
      role: "IT Professional",
    },
    {
      text: "Beautiful environment and well planned layout. Perfect place for our dream villa.",
      name: "Priya & Karthik",
      role: "Happy Customers",
    },
    {
      text: "Very professional team and transparent process. Highly recommended!",
      name: "Sridhar",
      role: "Business Owner",
    },
    {
      text: "Great location with high appreciation potential. Very happy with my purchase.",
      name: "Nandhini",
      role: "Home Maker",
    },
    {
      text: "Best gated community project near OMR. Loved the design and ambience.",
      name: "Harish",
      role: "Software Engineer",
    },
  ];

  return (
    <section className="testimonial-section">
      <h2 className="section-title">
        WHAT OUR CUSTOMERS SAY
      </h2>

      <div className="slider">
        <div className="slide-track">
          {[...testimonials, ...testimonials].map((item, index) => (
            <div className="testimonial-card" key={index}>
              <div className="quote">❝</div>

              <p className="testimonial-text">
                {item.text}
              </p>

              <div className="customer-info">
                <h4>- {item.name}</h4>
                <span>{item.role}</span>
              </div>

              <div className="stars">★★★★★</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}