import React, { useRef } from 'react';

export default function Reviews({ resenas, loading }) {
  const scrollRef = useRef(null);

  const moverSlider = (direccion) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const desplazamiento = direccion === 'derecha' ? clientWidth : -clientWidth;
      scrollRef.current.scrollTo({
        left: scrollLeft + desplazamiento,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="section-full container-full" id="resenas">
      <div className="section-header-centered reveal-on-scroll">
        <h2 className="title-wide">RESEÑAS</h2>
        <div className="separator-block">
            <div className="separator-line celeste"></div>
            <div className="separator-diamond"></div>
            <div className="separator-line celeste"></div>
        </div>
      </div>

      <div className="slider-wrapper reveal-on-scroll delay-200">
        <button className="slider-btn prev" onClick={() => moverSlider('izquierda')}>❮</button>
        <div className="testimonials-grid slider-mode" ref={scrollRef}>
          {loading ? (
             <div className="loader-box">Cargando testimonios...</div>
          ) : resenas.length > 0 ? (
            resenas.map((r) => (
              <div key={r.id} className={`testimonial-card slider-item ${parseInt(r.destacada) === 1 ? 'highlighted' : ''}`}>
                <div className="quote-icon">“</div>
                <div className="stars">{"★".repeat(parseInt(r.estrellas) || 5)}</div>
                <p className="testimonial-text">"{r.comentario}"</p>
                <div className="testimonial-user">
                  <div className="user-avatar-placeholder">
                    {r.nombre ? r.nombre.substring(0, 2).toUpperCase() : "V"}
                  </div>
                  <div className="user-info">
                    <h4>{r.nombre}</h4>
                    <span>{r.puesto || "Cliente Satisfecho"}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="loader-box">Cargando testimonios...</div>
          )}
        </div>
        <button className="slider-btn next" onClick={() => moverSlider('derecha')}>❯</button>
      </div>
    </section>
  );
}