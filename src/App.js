import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

const App = () => (
  <>
    <a href="#main" className="skip-link">
      Skip to content
    </a>
    <Navbar />
    <main id="main">
      <Hero />
      <Work />
      <Experience />
      <Skills />
    </main>
    <Contact />
  </>
);

export default App;
