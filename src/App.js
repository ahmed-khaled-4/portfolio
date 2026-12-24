import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { startScroll } from './scroll';

const App = () => {
  useEffect(startScroll, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        {/* Experience slides up over the hero, which stays in place behind it. */}
        <div className="opening">
          <Hero />
          <Experience />
        </div>
        <Projects />
        <Skills />
      </main>
      <Contact />
    </>
  );
};

export default App;
