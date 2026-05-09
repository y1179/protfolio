import React from 'react';
import  Navbar  from './layout/Navbar';
import  Footer  from './layout/Footer';
import Hero from './sections/Hero';
import  About  from './sections/About';
import Contact  from './sections/Contact';
import Project from './sections/Project';

function App() {
  return (
    <div className="min-h-screen overflow-hidden">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Project />
        <Contact />
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default App;