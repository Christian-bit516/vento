import React from 'react';

export default function Contact() {
  return (
    <section className="section-full container-full" id="contacto">
      <div className="contact-grid-layout reveal-on-scroll">
        <div className="contact-info-side">
          <div className="icon-wrapper-v" style={{ marginBottom: '20px' }}>
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>
          </div>
          <h2 className="title-wide gradient-text" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', lineHeight: '1.1' }}>
            Solicita una evaluación estratégica de tu proyecto
          </h2>
          <h2 className="main-title" style={{ fontSize: '3rem', marginTop: '10px' }}>Contáctanos</h2>
          
          <div className="contact-details" style={{ marginTop: '40px' }}>
            <div className="contact-item-row">
              <span style={{ color: 'var(--celeste)' }}>✉</span>
              <div>
                <p style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.1rem' }}>Desarrollemos tu software a medida</p>
                <p style={{ color: '#888', fontSize: '1rem' }}>servicios@vento.pro</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-side">
          <h3>Hablemos de tu próximo proyecto</h3>
          <form className="vento-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <input type="text" placeholder="Nombres" required />
              <input type="text" placeholder="Nombre de empresa" required />
            </div>
            <div className="form-row">
              <input type="text" placeholder="Cargo" />
              <input type="tel" placeholder="Teléfono" required />
            </div>
            <div className="form-row">
              <input type="email" placeholder="Correo electrónico" className="full-width" required />
            </div>
            <div className="form-row">
              <input type="text" placeholder="País" />
              <input type="text" placeholder="Asunto" required />
            </div>
            <div className="form-row">
              <textarea placeholder="Mensaje" rows="5" className="full-width" required></textarea>
            </div>
            <button type="submit" className="btn-modern submit-btn" style={{width: '100%', marginTop: '10px'}}>Enviar Mensaje</button>
          </form>
        </div>
      </div>
    </section>
  );
}