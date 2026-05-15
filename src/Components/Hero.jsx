import { Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">

      <div className="overlay"></div>

      <div className="hero-content">

        {/* LEFT SIDE */}

        <div className="left-content">
          <h1> What if your address <br />
  <span>could upgrade</span> <br /></h1>

        <h1 className="typing-title">
  your entire <br></br> lifestyle?
</h1>

          <p>
            Luxury Villa Plots Near OMR & ECR <br />
            DTCP & RERA Approved | Gated Community
          </p>

          <div className="features">

            <div className="feature-box">
              <h3>🏡</h3>
              <span>PREMIUM</span>
              <p>VILLA PLOTS</p>
            </div>

            <div className="feature-box">
              <h3>⭐</h3>
              <span>WORLD CLASS</span>
              <p>AMENITIES</p>
            </div>

            <div className="feature-box">
              <h3>📈</h3>
              <span>HIGH ROI</span>
              <p>INVESTMENT</p>
            </div>

          </div>

          <div className="hero-buttons">

            <button className="gold-btn">
              BOOK SITE VISIT
            </button>

            <button className="dark-btn">
              DOWNLOAD BROCHURE
              <Download size={16} />
            </button>

          </div>

        </div>

        {/* RIGHT FORM */}

        <div className="form-container">

          <h2>GET EXCLUSIVE OFFER</h2>

          <p>Limited Plots Available!</p>

          <input type="text" placeholder="Your Name" />

          <input type="text" placeholder="Your Mobile Number" />

          <input type="email" placeholder="Your Email" />

          <select>
            <option>Interested In</option>
            <option>Villa Plot</option>
            <option>Investment</option>
          </select>

          <button>ENQUIRE NOW</button>

        </div>

      </div>
    </section>
  );
}