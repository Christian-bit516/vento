import React, { useState, useEffect } from 'react';
import './App.css';

import Header from './components/Header';
import Hero from './components/Hero';
import Clients from './components/Clients';
import Stats from './components/Stats';
import Services from './components/Services';
import Process from './components/Process';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Reviews from './components/Reviews';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [proyectos, setProyectos] = useState([]);
  const [resenas, setResenas] = useState([]);
  const [loading, setLoading] = useState(true);

  // Intersection Observer para las animaciones "reveal-on-scroll"
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15 
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); 
        }
      });
    }, observerOptions);

    // Damos un pequeño respiro a React para que monte los hijos en el DOM
    setTimeout(() => {
      const revealElements = document.querySelectorAll('.reveal-on-scroll');
      revealElements.forEach(el => observer.observe(el));
    }, 100);

    return () => {
      observer.disconnect();
    };
  }, [proyectos, resenas]); 

  // Fetch de las APIs (proyectos y reseñas)
  useEffect(() => {
    const fetchProyectos = fetch('http://localhost/vento/vento_api/get_proyectos.php').then(res => res.json());
    const fetchResenas = fetch('http://localhost/vento/vento_api/get_resenas.php').then(res => res.json());

    Promise.all([
      fetchProyectos.catch(err => {
        console.error("Error en proyectos:", err);
        return [];
      }),
      fetchResenas.catch(err => {
        console.error("Error en reseñas:", err);
        return [];
      })
    ])
    .then(([dataProyectos, dataResenas]) => {
      setProyectos(dataProyectos);
      setResenas(dataResenas);
      setLoading(false);
    })
    .catch(err => {
      console.error("Error general:", err);
      setLoading(false);
    });
  }, []);

  return (
    <div className="app-container">
      {/* Elementos fijos de fondo */}
      <div className="bg-grid-pattern"></div>
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>

      <Header />

      <main className="main-wrapper">
        <Hero />
        <Clients />
        <Stats />
        <Services />
        <Process />
        <About />
        
        {/* Pasamos los estados correspondientes por props */}
        <Portfolio proyectos={proyectos} loading={loading} />
        <Reviews resenas={resenas} loading={loading} />
        
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;