import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section id="about" className="page-section">
          <h2>About Me</h2>
        </section>

        <section id="work" className="page-section">
          <h2>Selected Work</h2>
        </section>

        <section id="skills" className="page-section">
          <h2>Skills & Technologies</h2>
        </section>

        <section id="contact" className="page-section">
          <h2>Let's Connect</h2>
        </section>
      </main>
    </>
  );
}

export default App;
