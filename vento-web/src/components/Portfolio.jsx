import React, { useState } from 'react';

export default function Portfolio({ proyectos, loading }) {
  const [filtroCategoria, setFiltroCategoria] = useState('Todos');

  const categoriasUnicas = ['Todos', ...new Set(proyectos.map(p => p.categoria).filter(Boolean))];
  const proyectosFiltrados = filtroCategoria === 'Todos' 
    ? proyectos 
    : proyectos.filter(p => p.categoria === filtroCategoria);

  return (
    <section className="section-full container-full" id="portafolio">
      <div className="section-header reveal-on-scroll">
        <span className="subtitle" style={{ color: 'var(--celeste)' }}>// TRABAJOS RECIENTES</span>
        <h2 className="title-wide">CASOS DE ÉXITO</h2>
      </div>
      
      {!loading && proyectos.length > 0 && (
        <div className="portfolio-filters reveal-on-scroll delay-100" style={{ justifyContent: 'flex-start' }}>
          {categoriasUnicas.map(cat => (
            <button 
              key={cat} 
              className={`filter-btn ${filtroCategoria === cat ? 'active' : ''}`}
              onClick={() => setFiltroCategoria(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="portfolio-max-grid">
        {loading ? (
          <div className="loader-box">Cargando proyectos...</div>
        ) : (
          proyectosFiltrados.length > 0 ? (
            proyectosFiltrados.map((p, index) => (
              <div className="card-wide-reveal reveal-on-scroll" key={p.id} style={{animationDelay: `${(index % 3) * 0.15}s`}}>
                <div className="card-inner">
                  <span className="cat-tag">{p.categoria}</span>
                  <h3>{p.nombre}</h3>
                  <p>{p.descripcion}</p>
                  <div className="tech-pills">
                     {p.tecnologia && p.tecnologia.split(',').map(t => <span key={t}>{t.trim()}</span>)}
                  </div>
                </div>
              </div>
            ))
          ) : <div className="loader-box">No hay proyectos para mostrar en esta categoría.</div>
        )}
      </div>
    </section>
  );
}