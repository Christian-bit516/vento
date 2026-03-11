import React from 'react';

export default function CTA() {
  return (
    <section className="container-full reveal-on-scroll">
      <div className="cta-banner">
        <div className="cta-content">
          <h2 className="title-wide" style={{marginBottom: '20px', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', lineHeight: '1.2'}}>
            Software empresarial a medida,<br/>eficiente y escalable.
          </h2>
          <p className="hero-p" style={{color: '#ccc', marginBottom: '0', maxWidth: '800px', fontSize: '1.15rem'}}>
            Diseñamos y construimos plataformas que integran áreas, optimizan procesos críticos y<br/>
            generan ventaja competitiva. Trabajamos con empresas que requieren soluciones sólidas,<br/>
            seguras y alineadas a su operación.
          </p>
        </div>
      </div>
    </section>
  );
}