import React from 'react';

export default function About() {
  return (
    <section className="section-full container-full" id="nosotros" style={{ paddingTop: '0' }}>
      <div className="about-split reveal-on-scroll">
        <div className="about-text">
          <h2 className="title-wide" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
            Desarrollo de software a medida para optimizar tu operación
          </h2>
          <br />
          <p className="hero-p" style={{ marginBottom: '20px' }}>
            En Vento desarrollamos plataformas y aplicativos diseñados para mejorar la operación, automatizar tareas críticas y dar mayor control sobre tus procesos.
          </p>
          <p className="hero-p">
            Aplicamos la metodología que sea la más óptima de acuerdo a la solución con diseño funcional, arquitectura, QA y soporte continuo para garantizar resultados.
          </p>
        </div>
        <div className="about-visual reveal-on-scroll delay-200">
          <div className="mockup-container">
            <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop" alt="Dashboard Vento" className="about-img" />
            <div className="image-border-glow"></div>
          </div>
        </div>
      </div>
    </section>
  );
}