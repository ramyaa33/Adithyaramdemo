import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* LOGO */}

      <div className="logo">
        <h2>ADITYARAM</h2>
        <h4>GROUP OF COMPANY</h4>
      </div>

      {/* NAV LINKS */}

      <ul className={menuOpen ? "nav-links active-menu" : "nav-links"}>

        <li>Home</li>
        <li>About Us</li>
        <li>Aura</li>
        <li>Amenities</li>
        <li>Location</li>
        <li>Gallery</li>
        <li>Contact Us</li>

      </ul>

      {/* RIGHT SIDE */}

      <div className="nav-right">

        <button className="visit-btn">
          BOOK SITE VISIT →
        </button>

        {/* MOBILE MENU ICON */}

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          {menuOpen ? <X size={28} /> : <Menu size={28} />}

        </div>

      </div>

    </nav>
  );
}