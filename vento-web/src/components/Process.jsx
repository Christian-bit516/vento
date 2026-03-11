import React from 'react';

export default function Process() {
  return (
    <section className="section-full container-full" style={{ paddingTop: '0' }}>
      <div className="section-header-centered reveal-on-scroll">
        <h2 className="title-wide" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>Cómo Trabajamos</h2>
        <p className="hero-p" style={{ margin: '0 auto', textAlign: 'center' }}>Un proceso ágil, transparente y escalable desde la idea inicial hasta el lanzamiento a producción.</p>
      </div>
      <div className="process-grid">
        <div className="process-step reveal-on-scroll">
          <div className="step-number">01</div>
          <h4>Descubrimiento</h4>
          <p>Analizamos tu negocio y requerimientos para diseñar la arquitectura ideal.</p>
        </div>
        <div className="process-step reveal-on-scroll delay-100">
          <div className="step-number">02</div>
          <h4>Diseño UI/UX</h4>
          <p>Creamos prototipos interactivos asegurando la mejor experiencia de usuario.</p>
        </div>
        <div className="process-step reveal-on-scroll delay-200">
          <div className="step-number">03</div>
          <h4>Desarrollo</h4>
          <p>Escribimos código limpio y escalable con entregas funcionales progresivas.</p>
        </div>
        <div className="process-step reveal-on-scroll delay-300">
          <div className="step-number">04</div>
          <h4>Lanzamiento</h4>
          <p>Desplegamos tu proyecto en servidores de alto rendimiento con monitoreo.</p>
        </div>
      </div>
    </section>
  );
}