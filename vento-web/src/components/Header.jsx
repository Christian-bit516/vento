import React from 'react';
import logo from '../assets/vento.png';

export default function Header() {
  return (
    <header className="navbar-solid">
      <div className="nav-inner container-full">
        {/* 1. IZQUIERDA: LOGO LIMPIO */}
        <div className="nav-brand fade-in-element">
          <a href="#inicio" className="brand-logo-link">
            <img src={logo} alt="Vento Logo" className="logo-main-img" />
          </a>
        </div>
        
        {/* 2. CENTRO: ICONO HOME + ENLACES */}
        <div className="nav-center fade-in-element delay-100">
          <a href="#inicio" className="nav-home-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          </a>
          <nav className="nav-menu">
            <a href="#nosotros" className="nav-item">LA AGENCIA</a>
            <a href="#servicios" className="nav-item">SERVICIOS</a>
            <a href="#portafolio" className="nav-item">PORTAFOLIO</a>
            <a href="#contacto" className="nav-item">CONTACTO</a>
          </nav>
        </div>

        {/* 3. DERECHA: REDES + CORREO + BOTÓN TELÉFONO */}
        <div className="nav-right fade-in-element delay-200">
          <div className="nav-socials">
            <a href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
            <a href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
            <a href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></a>
          </div>
          
          <div className="nav-email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            <span>info@vento.pro</span>
          </div>

          <a href="https://wa.me/51999999999" className="btn-phone-nav">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            (51) 999 999 999
          </a>
        </div>
      </div>
    </header>
  );
}