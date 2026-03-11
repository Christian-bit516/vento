import React, { useState, useEffect, useRef } from 'react'; // Agregué useRef
import './App.css';
import logo from './assets/logo.png';
import heroImg from './assets/logo.png';

function App() {
  const [proyectos, setProyectos] = useState([]);
  const [resenas, setResenas] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- LÓGICA AGREGADA PARA EL SLIDER ---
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
  // ---------------------------------------

  useEffect(() => {
    const fetchProyectos = fetch('http://localhost/vento/vento_api/get_proyectos.php').then(res => res.json());
    const fetchResenas = fetch('http://localhost/vento/vento_api/get_resenas.php').then(res => res.json());

    Promise.all([
      fetchProyectos.catch(err => {
        console.error("Error en proyectos:", err);
        return [];
      }),
      fetchResenas.catch(err => {
        console.error("Error en reseñas:", err);
        return [];
      })
    ])
    .then(([dataProyectos, dataResenas]) => {
      setProyectos(dataProyectos);
      setResenas(dataResenas);
      setLoading(false);
    })
    .catch(err => {
      console.error("Error general:", err);
      setLoading(false);
    });
  }, []);

  return (
    <div className="app-container">
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>

      <header className="navbar-solid">
        <div className="nav-inner container-full">
          <div className="nav-brand">
            <img src={logo} alt="Vento Logo" className="logo-main" />
          </div>
          <nav className="nav-menu">
            <a href="#inicio" className="nav-item" data-text="Inicio">Inicio</a>
            <a href="#servicios" className="nav-item" data-text="Servicios">Servicios</a>
            <a href="#portafolio" className="nav-item" data-text="Proyectos">Proyectos</a>
          </nav>
          <div className="nav-actions">
            <a href="https://wa.me/tu_numero" className="btn-direct">HABLEMOS</a>
          </div>
        </div>
      </header>

      <main className="main-wrapper">
        
        {/* SECCIÓN HERO (IGUAL) */}
        <section className="hero-split container-full" id="inicio">
          <div className="hero-text">
            <h1 className="main-title">VENTO<span className="dot">.</span></h1>
            <h2 className="glitch-text" data-text="Next-Gen Software">Next-Gen Software</h2>
            <p className="hero-p">
              Arquitectura de software peruana diseñada para el mercado global. 
              Gabriel Saldivar & un Tarado ingeniería de alto nivel con interfaces vanguardistas.
            </p>
            <div className="hero-actions">
              <a href="#portafolio" className="btn-main">Explorar Portafolio</a>
            </div>
          </div>

          <div className="hero-visual">
             <div className="image-mask">
                <img src={heroImg} alt="Vento Software" className="hero-main-img" />
                <div className="image-border-glow"></div>
             </div>
             <div className="deco-square"></div>
             <div className="deco-circle"></div>
          </div>
        </section>

        {/* SECCIÓN SERVICIOS (IGUAL) */}
        <section className="section-full container-full" id="servicios">
          <div className="section-header-centered">
            <h2 className="title-wide">NUESTROS SERVICIOS</h2>
            <div className="separator-block">
                <div className="separator-line cyan"></div>
                <div className="separator-diamond"></div>
                <div className="separator-line cyan"></div>
            </div>
          </div>

          <div className="services-visual-grid">
            <div className="service-card-visual">
              <div className="card-visual-inner">
                <div className="icon-wrapper-v">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2.25 2.25h1.381c.51 0 .951.343 1.077.842l1.374 5.496m0 0a2.25 2.25 0 101.996 1.996.75.75 0 011.996-1.996m-1.996 0h8.653c.51 0 .951.343 1.077.842l1.374 5.496m0 0a2.25 2.25 0 101.996 1.996.75.75 0 011.996-1.996m-1.996 0H6.75m12 0v1.5a2.25 2.25 0 01-2.25 2.25H9a2.25 2.25 0 01-2.25-2.25v-1.5M19.5 6.75V16.5a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75V6.75m15 0a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25M19.5 6.75h1.5a.75.75 0 01.75.75V16.5a2.25 2.25 0 01-2.25 2.25H5.25a2.25 2.25 0 01-2.25-2.25V6.75h-1.5"></path></svg>
                </div>
                <h3>TIENDAS VIRTUALES</h3>
                <p>Plataformas e-commerce autogestionables y optimizadas para la venta.</p>
              </div>
            </div>

            <div className="service-card-visual">
              <div className="card-visual-inner">
                <div className="icon-wrapper-v">
                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m3.75-3l1.5 16.5"></path></svg>
                </div>
                <h3>DESARROLLO PROFESIONAL</h3>
                <p>Ingeniería de software a medida priorizando rendimiento y seguridad.</p>
              </div>
            </div>

            <div className="service-card-visual">
              <div className="card-visual-inner">
                <div className="icon-wrapper-v">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"></path></svg>
                </div>
                <h3>DISEÑO WEB PREMIUM</h3>
                <p>Sitios web estéticos que generan confianza y credibilidad en tu marca.</p>
              </div>
            </div>

            <div className="service-card-visual">
              <div className="card-visual-inner">
                <div className="icon-wrapper-v">
                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.243 2.118H6.618a2.25 2.25 0 01-2.243-2.118L3.75 7.5m16.5 0v1.501m0-1.501c0-.414-.336-.75-.75-.75H4.5c-.414 0-.75.336-.75.75v1.501m16.5 0c0 .414-.336.75-.75.75H4.5c-.414 0-.75-.336-.75-.75v-1.501m16.5 0a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15v-1.5m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 12.75V15m18 0h-1.5m1.5 0a.75.75 0 110 1.5.75.75 0 010-1.5zm-16.5 0a.75.75 0 110 1.5.75.75 0 010-1.5zm16.5 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 12.75V15"></path></svg>
                </div>
                <h3>SISTEMAS WEB</h3>
                <p>Herramientas complejas: reservas, chats e integraciones de bases de datos.</p>
              </div>
            </div>

            <div className="service-card-visual">
              <div className="card-visual-inner">
                <div className="icon-wrapper-v">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"></path></svg>
                </div>
                <h3>DISEÑO RESPONSIVE</h3>
                <p>Interfaces que se adaptan perfectamente a todas las pantallas.</p>
              </div>
            </div>

            <div className="service-card-visual">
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

        {/* SECCIÓN PORTAFOLIO (IGUAL) */}
        <section className="section-full container-full" id="portafolio">
            <div className="section-header">
              <span className="subtitle">// TRABAJOS RECIENTES</span>
              <h2 className="title-wide">CASOS DE ÉXITO</h2>
            </div>
            
            <div className="portfolio-max-grid">
              {loading ? (
                <div className="loader-box">Sincronizando Base de Datos...</div>
              ) : (
                proyectos.length > 0 ? (
                  proyectos.map((p, index) => (
                    <div className="card-wide-reveal" key={p.id} style={{animationDelay: `${index * 0.15}s`}}>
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
                ) : <div className="loader-box">No hay proyectos para mostrar.</div>
              )}
            </div>
        </section>

        {/* SECCIÓN RESEÑAS CON SLIDER DE 3 */}
        <section className="section-full container-full" id="resenas">
          <div className="section-header-centered">
            <h2 className="title-wide">RESEÑAS</h2>
            <div className="separator-block">
                <div className="separator-line cyan"></div>
                <div className="separator-diamond"></div>
                <div className="separator-line cyan"></div>
            </div>
          </div>

          {/* CONTENEDOR NUEVO PARA EL SLIDER */}
          <div className="slider-wrapper">
            <button className="slider-btn prev" onClick={() => moverSlider('izquierda')}>❮</button>
            
            <div className="testimonials-grid slider-mode" ref={scrollRef}>
              {resenas.length > 0 ? (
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
                <div className="loader-box">Esperando testimonios de la base de datos...</div>
              )}
            </div>

            <button className="slider-btn next" onClick={() => moverSlider('derecha')}>❯</button>
          </div>
        </section>
      </main>

      {/* FOOTER (IGUAL) */}
      <footer className="footer-ultra">
        <div className="footer-top-grid container-full">
          <div className="footer-info">
            <img src={logo} alt="Vento" className="logo-footer" />
            <p className="footer-desc">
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
    </div>
  );
}

export default App;