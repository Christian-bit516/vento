import React from 'react';

export default function Services() {
  return (
    <section className="section-full container-full" id="servicios">
      <div className="section-header-centered reveal-on-scroll">
        <span className="subtitle" style={{ color: 'var(--celeste)' }}>LO QUE HACEMOS MEJOR</span>
        <h2 className="title-wide">NUESTROS SERVICIOS</h2>
        <div className="separator-block">
            <div className="separator-line celeste"></div>
            <div className="separator-diamond"></div>
            <div className="separator-line celeste"></div>
        </div>
      </div>

      <div className="services-visual-grid">
        <div className="service-card-visual reveal-on-scroll">
          <div className="card-visual-inner">
            <div className="icon-wrapper-v">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2.25 2.25h1.381c.51 0 .951.343 1.077.842l1.374 5.496m0 0a2.25 2.25 0 101.996 1.996.75.75 0 011.996-1.996m-1.996 0h8.653c.51 0 .951.343 1.077.842l1.374 5.496m0 0a2.25 2.25 0 101.996 1.996.75.75 0 011.996-1.996m-1.996 0H6.75m12 0v1.5a2.25 2.25 0 01-2.25 2.25H9a2.25 2.25 0 01-2.25-2.25v-1.5M19.5 6.75V16.5a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75V6.75m15 0a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25M19.5 6.75h1.5a.75.75 0 01.75.75V16.5a2.25 2.25 0 01-2.25 2.25H5.25a2.25 2.25 0 01-2.25-2.25V6.75h-1.5"></path></svg>
            </div>
            <h3>TIENDAS VIRTUALES</h3>
            <p>Plataformas e-commerce autogestionables y optimizadas para la venta.</p>
          </div>
        </div>
        <div className="service-card-visual reveal-on-scroll delay-100">
          <div className="card-visual-inner">
            <div className="icon-wrapper-v">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m3.75-3l1.5 16.5"></path></svg>
            </div>
            <h3>DESARROLLO PROFESIONAL</h3>
            <p>Ingeniería de software a medida priorizando rendimiento y seguridad.</p>
          </div>
        </div>
        <div className="service-card-visual reveal-on-scroll delay-200">
          <div className="card-visual-inner">
            <div className="icon-wrapper-v">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"></path></svg>
            </div>
            <h3>DISEÑO WEB PREMIUM</h3>
            <p>Sitios web estéticos que generan confianza y credibilidad en tu marca.</p>
          </div>
        </div>
        <div className="service-card-visual reveal-on-scroll">
          <div className="card-visual-inner">
            <div className="icon-wrapper-v">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.243 2.118H6.618a2.25 2.25 0 01-2.243-2.118L3.75 7.5m16.5 0v1.501m0-1.501c0-.414-.336-.75-.75-.75H4.5c-.414 0-.75.336-.75.75v1.501m16.5 0c0 .414-.336.75-.75.75H4.5c-.414 0-.75-.336-.75-.75v-1.501m16.5 0a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15v-1.5m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 12.75V15m18 0h-1.5m1.5 0a.75.75 0 110 1.5.75.75 0 010-1.5zm-16.5 0a.75.75 0 110 1.5.75.75 0 010-1.5zm16.5 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 12.75V15"></path></svg>
            </div>
            <h3>SISTEMAS WEB</h3>
            <p>Herramientas complejas: reservas, chats e integraciones de bases de datos.</p>
          </div>
        </div>
        <div className="service-card-visual reveal-on-scroll delay-100">
          <div className="card-visual-inner">
            <div className="icon-wrapper-v">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"></path></svg>
            </div>
            <h3>DISEÑO RESPONSIVE</h3>
            <p>Interfaces que se adaptan perfectamente a todas las pantallas.</p>
          </div>
        </div>
        <div className="service-card-visual reveal-on-scroll delay-200">
          <div className="card-visual-inner">
            <div className="icon-wrapper-v">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"></path></svg>
            </div>
            <h3>SEO OPTIMIZACIÓN</h3>
            <p>Mejora tu visibilidad y atrae tráfico cualificado a tu negocio.</p>
          </div>
        </div>
      </div>
    </section>
  );
}