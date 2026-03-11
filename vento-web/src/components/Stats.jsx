import React from 'react';

export default function Stats() {
  return (
    <section className="stats-section container-full">
      <div className="stats-grid">
        <div className="stat-card reveal-on-scroll">
          <h3 className="stat-number">+50</h3>
          <p className="stat-label">Proyectos Entregados</p>
        </div>
        <div className="stat-card reveal-on-scroll delay-100">
          <h3 className="stat-number">99%</h3>
          <p className="stat-label">Código Optimizado</p>
        </div>
        <div className="stat-card reveal-on-scroll delay-200">
          <h3 className="stat-number">+15</h3>
          <p className="stat-label">Empresas Aliadas</p>
        </div>
        <div className="stat-card reveal-on-scroll delay-300">
          <h3 className="stat-number">24/7</h3>
          <p className="stat-label">Soporte Técnico</p>
        </div>
      </div>
    </section>
  );
}