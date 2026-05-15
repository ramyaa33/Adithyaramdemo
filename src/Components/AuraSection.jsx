import React from "react";
import "./AuraSection.css";
import landImage from "../assets/land.png";
import MapImage from "../assets/map.jpeg";
import VillaImage from "../assets/villa.png";

export default function AuraSection() {
  const amenities = [
    "Club House",
    "Swimming Pool",
    "Children's Play Area",
    "Park & Open Spaces",
    "Indoor Games",
    "Gym & Fitness Zone",
    "24/7 Security",
  ];

  const connectivity = [
    ["Kelambakkam Junction", "02 Mins"],
    ["OMR", "10 Mins"],
    ["Siruseri IT Park", "15 Mins"],
    ["Vandalur - Kelambakkam Rd", "02 Mins"],
    ["Chettinad Hospital", "15 Mins"],
    ["Malls & Schools", "10 - 15 Mins"],
    ["ECR Beach", "20 Mins"],
  ];

  const investPoints = [
    "Located in Chennai's fastest growing corridor",
    "High potential for appreciation",
    "Perfect for building your dream home",
    "Surrounded by IT parks, schools & hospitals",
    "Ideal for both end use and investment",
  ];

  return (
    <div className="aura-wrapper">
      <div className="overlay"></div>

      <div className="container">
        {/* TOP GRID */}

        <div className="top-grid">
          {/* AMENITIES */}

          <div className="card amenities-card">
            <h2>
              WORLD CLASS <br /> AMENITIES
            </h2>

            <ul>
              {amenities.map((item, index) => (
                <li key={index}>
                  <span className="icon">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* IMAGE SECTION */}

         <div className="card map-card">
  
    <div className="card map-card">
  <img src={landImage} alt="map" />
</div>
    
  
</div>

          {/* CONNECTIVITY */}

          <div className="card connectivity-card">
            <h2>
              EXCELLENT <br /> CONNECTIVITY
            </h2>

            <div className="connectivity-list">
              {connectivity.map(([place, time], index) => (
                <div className="connect-row" key={index}>
                  <span>{place}</span>
                  <strong>{time}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* MAP */}

          <div className="card map-card">
<a
    href="https://maps.app.goo.gl/Nu1drCPw2eQtj4EQ8"
    target="_blank"
    rel="noopener noreferrer"
    className="map-link"
  ></a>
          <div className="card map-card">
           <img src={MapImage} alt="map" />
          </div>
          <div className="map-overlay">
      OPEN LOCATION
    </div>
        </div>
        
        </div>
        

        {/* BOTTOM GRID */}

        <div className="bottom-grid">
          {/* MASTER PLAN */}

          <div className="card master-card">
            <h2>MASTER PLAN</h2>

            <div className="master-image">
              <img src={VillaImage}
               alt="masterplan" />
            </div>

            <button className="gold-btn">
              VIEW MASTER PLAN →
            </button>
          </div>

          {/* INVEST */}

          <div className="card invest-card">
            <h2>
              Experience luxury with your Lakeview Villa Plot  <span>-Adityaram Aura</span>
            </h2>

            <ul>
              {investPoints.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <button className="gold-btn">
              DOWNLOAD BROCHURE →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}