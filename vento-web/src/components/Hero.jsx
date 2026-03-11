import React from 'react';
import heroImg from '../assets/logo.png';

export default function Hero() {
  return (
    <section className="hero-split container-full" id="inicio">
      <div className="hero-text fade-in-element">
        <h1 className="main-title">VENTO<span className="dot">.</span></h1>
        <h2 className="glitch-text">Next-Gen Software</h2>
        <p className="hero-p">
          Arquitectura de software peruana diseñada para el mercado global. 
          Ingeniería de alto nivel con interfaces vanguardistas y enfocadas en la conversión.
        </p>
        <div className="hero-actions">
          <a href="#portafolio" className="btn-modern">Explorar Portafolio</a>
        </div>
      </div>

      <div className="hero-visual fade-in-element delay-300">
         <div className="image-mask">
            <img src={heroImg} alt="Vento Software" className="hero-main-img" />
            <div className="image-border-glow"></div>
         </div>
         <div className="deco-square"></div>
         <div className="deco-circle"></div>
      </div>
    </section>
  );
}