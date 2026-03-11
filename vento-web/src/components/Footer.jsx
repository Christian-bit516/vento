import React from 'react';
import logo from '../assets/vento.png';

export default function Footer() {
  return (
    <footer className="footer-ultra">
      <div className="footer-top-grid container-full reveal-on-scroll">
        <div className="footer-info">
           <a href="#inicio" className="brand-logo-link" style={{ marginBottom: '20px', display: 'inline-flex' }}>
              <img src={logo} alt="Vento Logo" className="logo-main-img-footer" />
          </a>
          
          <p className="footer-desc" style={{ marginTop: '10px' }}>
            Transformamos la visión de tu negocio en una realidad tecnológica. 
            Especialistas en desarrollo a medida desde Lima, Perú.
          </p>
          <div className="footer-social-links">
            <span>INSTAGRAM</span>
            <span>LINKEDIN</span>
            <span>GITHUB</span>
          </div>
        </div>
        
        <div className="footer-links-group">
          <span className="footer-label">NAVEGACIÓN</span>
          <a href="#inicio">Home</a>
          <a href="#servicios">Servicios</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#portafolio">Proyectos</a>
        </div>

        <div className="footer-contact-group">
          <span className="footer-label">CONTACTO</span>
          <p className="footer-email">hola@vento.pro</p>
          <p className="footer-location">Lima, Perú</p>
          <a href="https://wa.me/tu_numero" className="footer-wa-btn">CONTACTO DIRECTO</a>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="bottom-content container-full">
          <p>© 2026 VENTO SOFTWARE STUDIO | TODOS LOS DERECHOS RESERVADOS</p>
          <div className="bottom-devs">
            <p>PROYECTO POR: Mi</p>
          </div>
        </div>
      </div>
    </footer>
  );
}