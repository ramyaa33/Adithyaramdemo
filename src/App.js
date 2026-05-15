// App.js

import Navbar from "./Components/Header";
import Hero from "./Components/Hero";
import Stats from "./Components/Stats";
import "./index.css";
import AuraSection from "./Components/AuraSection";
import React from "./Components/React.jsx";
import Footer from "./Components/Footer.jsx"


function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Stats />
      <AuraSection />
       <React></React>
       <Footer></Footer>
    </div>
  );
}

export default App;