import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="relative min-h-screen bg-bg text-text-custom overflow-x-hidden">
      {/* Dynamic Background Grid Pattern */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none z-0" />

      {/* Main Pages Navigation Bar */}
      <Navbar />
      
      {/* Sections Wrapper */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>

      {/* Pages Footer */}
      <Footer />
    </div>
  );
};

export default Home;
export { Home };
