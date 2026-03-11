import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import logo from './assets/vento.png';
import heroImg from './assets/logo.png';

function App() {
  const [proyectos, setProyectos] = useState([]);
  const [resenas, setResenas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filtroCategoria, setFiltroCategoria] = useState('Todos');
  const scrollRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15 
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); 
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => observer.observe(el));

    return () => {
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, [proyectos, resenas]); 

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

  const categoriasUnicas = ['Todos', ...new Set(proyectos.map(p => p.categoria).filter(Boolean))];
  const proyectosFiltrados = filtroCategoria === 'Todos' 
    ? proyectos 
    : proyectos.filter(p => p.categoria === filtroCategoria);

  return (
    <div className="app-container">
      <div className="bg-grid-pattern"></div>
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>

      {/* --- HEADER NUEVO ESTILO AGENCIA --- */}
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
              {/* Icono de Casa (Home) */}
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

      <main className="main-wrapper">
        
        {/* HERO SECTION */}
        <section className="hero-split container-full" id="inicio">
          <div className="hero-text fade-in-element">
            <h1 className="main-title">VENTO<span className="dot">.</span></h1>
            <h2 className="glitch-text">Next-Gen Software</h2>
            <p className="hero-p">
              Arquitectura de software peruana diseñada para el mercado global. 
              Ingeniería de alto nivel con interfaces vanguardistas y enfocadas en la conversión.
            </p>
            <div className="hero-actions">
              <a href="#portafolio" className="btn-modern">Explorar Portafolio</a>
            </div>
          </div>

          <div className="hero-visual fade-in-element delay-300">
             <div className="image-mask">
                <img src={heroImg} alt="Vento Software" className="hero-main-img" />
                <div className="image-border-glow"></div>
             </div>
             <div className="deco-square"></div>
             <div className="deco-circle"></div>
          </div>
        </section>

        {/* CLIENTES */}
        <section className="clients-band container-full reveal-on-scroll">
          <p className="clients-title">EMPRESAS QUE CONFÍAN EN NUESTRO TRABAJO</p>
          <div className="clients-logos">
            <span className="client-logo-item">TechCorp</span>
            <span className="client-logo-item">Innova Latam</span>
            <span className="client-logo-item">Grupo Alpha</span>
            <span className="client-logo-item">Logística Sur</span>
            <span className="client-logo-item">Global Finance</span>
          </div>
        </section>

        {/* ESTADÍSTICAS */}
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

        {/* SERVICIOS */}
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

        {/* PROCESO */}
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

        {/* SOBRE NOSOTROS */}
        <section className="section-full container-full" id="nosotros" style={{ paddingTop: '0' }}>
          <div className="about-split reveal-on-scroll">
            <div className="about-text">
              <h2 className="title-wide" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                Desarrollo de software a medida para optimizar tu operación
              </h2>
              <br />
              <p className="hero-p" style={{ marginBottom: '20px' }}>
                En Vento desarrollamos plataformas y aplicativos diseñados para mejorar la operación, automatizar tareas críticas y dar mayor control sobre tus procesos.
              </p>
              <p className="hero-p">
                Aplicamos la metodología que sea la más óptima de acuerdo a la solución con diseño funcional, arquitectura, QA y soporte continuo para garantizar resultados.
              </p>
            </div>
            <div className="about-visual reveal-on-scroll delay-200">
              <div className="mockup-container">
                <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop" alt="Dashboard Vento" className="about-img" />
                <div className="image-border-glow"></div>
              </div>
            </div>
          </div>
        </section>

        {/* PORTAFOLIO */}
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

        {/* RESEÑAS */}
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
                <div className="loader-box">Cargando testimonios...</div>
              )}
            </div>
            <button className="slider-btn next" onClick={() => moverSlider('derecha')}>❯</button>
          </div>
        </section>

        {/* CTA BANNER */}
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

        {/* CONTACTO */}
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

      </main>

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
    </div>
  );
}

export default App;