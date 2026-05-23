<!DOCTYPE html>
<html lang="es">
<head>
  <!-- =============================================
       PIQUIS VET - Landing Page
       Organización sin fines de lucro de rescate y adopción de mascotas
       ============================================= -->
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Piquis Vet - Rescate y adopción responsable de mascotas. Dale una nueva oportunidad de vida a un animal rescatado." />
  <title>Piquis Vet | Rescate & Adopción de Mascotas</title>

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />

  <!-- Font Awesome para iconos -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />

  <!-- Hoja de estilos principal -->
  <link rel="stylesheet" href="css/styles.css" />
</head>
<body>

  <!-- =============================================
       HEADER / ENCABEZADO
       ============================================= -->
  <header class="header" id="header">
    <nav class="navbar">
      <!-- Logo -->
      <a href="#inicio" class="logo">
        <div class="logo-icon">
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Silueta de pata -->
            <ellipse cx="20" cy="26" rx="8" ry="7" fill="white" opacity="0.9"/>
            <ellipse cx="11" cy="18" rx="4" ry="5" fill="white" opacity="0.9"/>
            <ellipse cx="29" cy="18" rx="4" ry="5" fill="white" opacity="0.9"/>
            <ellipse cx="15" cy="12" rx="3" ry="4" fill="white" opacity="0.9"/>
            <ellipse cx="25" cy="12" rx="3" ry="4" fill="white" opacity="0.9"/>
          </svg>
        </div>
        <span class="logo-text">Piquis<em>Vet</em></span>
      </a>

      <!-- Menú de navegación -->
      <ul class="nav-menu" id="navMenu">
        <li><a href="#inicio" class="nav-link">Inicio</a></li>
        <li><a href="#nosotros" class="nav-link">Nosotros</a></li>
        <li><a href="#mascotas" class="nav-link">Adoptar</a></li>
        <li><a href="#impacto" class="nav-link">Impacto</a></li>
        <li><a href="#contacto" class="nav-link">Contacto</a></li>
      </ul>

      <!-- CTA Header -->
      <a href="#mascotas" class="btn btn-header">¡Adopta Ahora!</a>

      <!-- Botón hamburguesa para móvil -->
      <button class="hamburger" id="hamburger" aria-label="Abrir menú">
        <span></span><span></span><span></span>
      </button>
    </nav>
  </header>


  <!-- =============================================
       HERO SECTION
       ============================================= -->
  <section class="hero" id="inicio">
    <div class="hero-bg"></div>

    <!-- Animales decorativos (SVG inline) -->
    <div class="hero-pets-visual">
      <div class="pets-banner">
        <!-- Simulamos la imagen con SVG de mascotas adorables -->
        <div class="pet-row">
          <div class="pet-card-hero" data-delay="0">
            <div class="pet-emoji">🐶</div>
          </div>
          <div class="pet-card-hero" data-delay="150">
            <div class="pet-emoji">🐱</div>
          </div>
          <div class="pet-card-hero" data-delay="300">
            <div class="pet-emoji">🐕</div>
          </div>
          <div class="pet-card-hero" data-delay="450">
            <div class="pet-emoji">🐈</div>
          </div>
        </div>
      </div>
    </div>

    <div class="hero-content">
      <div class="hero-badge">❤️ Organización sin fines de lucro</div>
      <h1 class="hero-title">
        Dales una nueva<br/>
        <span class="highlight">oportunidad</span><br/>
        de ser amados
      </h1>
      <p class="hero-desc">
        En Piquis Vet rescatamos, cuidamos y encontramos hogares llenos de amor
        para animales que más lo necesitan. Adoptar es cambiar dos vidas: la de ellos y la tuya.
      </p>
      <div class="hero-actions">
        <a href="#mascotas" class="btn btn-primary">Ver mascotas en adopción →</a>
        <a href="#nosotros" class="btn btn-outline">Conoce nuestra historia</a>
      </div>
      <div class="hero-stats">
        <div class="stat"><strong>+340</strong><span>Rescatados</span></div>
        <div class="stat-divider"></div>
        <div class="stat"><strong>+280</strong><span>Adoptados</span></div>
        <div class="stat-divider"></div>
        <div class="stat"><strong>5</strong><span>Años activos</span></div>
      </div>
    </div>
  </section>


  <!-- =============================================
       SECCIÓN SOBRE NOSOTROS
       ============================================= -->
  <section class="about" id="nosotros">
    <div class="container">
      <div class="about-grid">
        <!-- Texto -->
        <div class="about-text">
          <p class="section-label">¿Quiénes somos?</p>
          <h2 class="section-title">Somos Piquis Vet</h2>
          <p class="about-desc">
            Somos una organización sin fines de lucro fundada en 2019 con un solo propósito:
            <strong>rescatar y dar en adopción a animales abandonados</strong>, garantizando
            que cada uno reciba atención veterinaria, amor y un hogar responsable.
          </p>
          <p class="about-desc">
            Nuestro equipo está formado por voluntarios apasionados, veterinarios dedicados
            y familias que creen que cada animal merece una segunda oportunidad.
          </p>

          <!-- Misión y Visión -->
          <div class="mission-cards">
            <div class="mission-card">
              <div class="mission-icon">🎯</div>
              <div>
                <h4>Misión</h4>
                <p>Rescatar animales en riesgo, brindarles rehabilitación veterinaria y conectarlos con familias que ofrezcan un hogar amoroso y responsable.</p>
              </div>
            </div>
            <div class="mission-card">
              <div class="mission-icon">🌟</div>
              <div>
                <h4>Visión</h4>
                <p>Ser la organización líder en adopción responsable, construyendo una comunidad donde ningún animal quede sin hogar.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Imagen decorativa -->
        <div class="about-visual">
          <div class="about-img-wrapper">
            <div class="about-img-main">
              <div class="about-emoji-display">
                <span>🐾</span>
                <p>Cada pata importa</p>
              </div>
            </div>
            <div class="about-badge-float">
              <i class="fas fa-heart"></i>
              <span>+5 años<br/>salvando vidas</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>


  <!-- =============================================
       SECCIÓN MASCOTAS EN ADOPCIÓN
       ============================================= -->
  <section class="pets" id="mascotas">
    <div class="container">
      <div class="section-header">
        <p class="section-label">Encuéntralos</p>
        <h2 class="section-title">Mascotas en adopción</h2>
        <p class="section-subtitle">Estos peluditos esperan una familia que los ame. ¿Podrías ser tú?</p>
      </div>

      <div class="pets-grid">

        <!-- Mascota 1 -->
        <div class="pet-card">
          <div class="pet-img" style="background: linear-gradient(135deg, #a8edea, #fed6e3);">
            <span class="pet-big-emoji">🐕</span>
            <div class="pet-status">Disponible</div>
          </div>
          <div class="pet-info">
            <div class="pet-header">
              <h3>Max</h3>
              <span class="pet-age">2 años</span>
            </div>
            <p class="pet-breed"><i class="fas fa-paw"></i> Labrador Mestizo</p>
            <p class="pet-desc">Max es un perro juguetón y cariñoso que ama los paseos. Lleva 3 meses con nosotros esperando su familia ideal. ¡Se lleva bien con niños!</p>
            <div class="pet-tags">
              <span>🧒 Apto para niños</span>
              <span>💉 Vacunado</span>
            </div>
            <a href="#contacto" class="btn btn-adopt">Adoptar a Max</a>
          </div>
        </div>

        <!-- Mascota 2 -->
        <div class="pet-card featured">
          <div class="pet-img" style="background: linear-gradient(135deg, #ffecd2, #fcb69f);">
            <span class="pet-big-emoji">🐈</span>
            <div class="pet-status">Disponible</div>
            <div class="pet-featured-badge">⭐ Destacado</div>
          </div>
          <div class="pet-info">
            <div class="pet-header">
              <h3>Luna</h3>
              <span class="pet-age">1 año</span>
            </div>
            <p class="pet-breed"><i class="fas fa-paw"></i> Gata Tabby</p>
            <p class="pet-desc">Luna es curiosa, independiente y muy cariñosa cuando confía en ti. Perfecta para apartamentos. Se lleva bien con otros gatos.</p>
            <div class="pet-tags">
              <span>🏠 Apto para apto</span>
              <span>💉 Esterilizada</span>
            </div>
            <a href="#contacto" class="btn btn-adopt">Adoptar a Luna</a>
          </div>
        </div>

        <!-- Mascota 3 -->
        <div class="pet-card">
          <div class="pet-img" style="background: linear-gradient(135deg, #d4fc79, #96e6a1);">
            <span class="pet-big-emoji">🐶</span>
            <div class="pet-status">Disponible</div>
          </div>
          <div class="pet-info">
            <div class="pet-header">
              <h3>Coco</h3>
              <span class="pet-age">4 años</span>
            </div>
            <p class="pet-breed"><i class="fas fa-paw"></i> Pug Rescatado</p>
            <p class="pet-desc">Coco fue rescatado de la calle hace 6 meses. Es tranquilo, obediente y le encanta dormir contigo. El compañero perfecto para casa.</p>
            <div class="pet-tags">
              <span>😴 Tranquilo</span>
              <span>💉 Vacunado</span>
            </div>
            <a href="#contacto" class="btn btn-adopt">Adoptar a Coco</a>
          </div>
        </div>

      </div>

      <div class="pets-cta">
        <p>¿Quieres conocer a más de nuestras mascotas?</p>
        <a href="#contacto" class="btn btn-primary">Ver todos los rescatados</a>
      </div>
    </div>
  </section>


  <!-- =============================================
       SECCIÓN DE BENEFICIOS / IMPACTO
       ============================================= -->
  <section class="impact" id="impacto">
    <div class="impact-bg"></div>
    <div class="container">
      <div class="section-header light">
        <p class="section-label">¿Por qué adoptar?</p>
        <h2 class="section-title">El impacto de adoptar</h2>
        <p class="section-subtitle">Adoptar no solo salva una vida, transforma la tuya también.</p>
      </div>

      <div class="impact-grid">
        <div class="impact-card">
          <div class="impact-icon">🏠</div>
          <h3>Das un hogar</h3>
          <p>Cada adopción libera espacio en nuestro refugio para rescatar a otro animal en peligro. Tu decisión tiene un efecto en cadena.</p>
        </div>
        <div class="impact-card">
          <div class="impact-icon">💰</div>
          <h3>Costo accesible</h3>
          <p>Adoptar es mucho más económico que comprar. Nuestras mascotas ya vienen vacunadas, desparasitadas y esterilizadas.</p>
        </div>
        <div class="impact-card">
          <div class="impact-icon">🧠</div>
          <h3>Bienestar mental</h3>
          <p>Las mascotas reducen el estrés, la ansiedad y la soledad. Tener un compañero animal mejora tu salud física y emocional.</p>
        </div>
        <div class="impact-card">
          <div class="impact-icon">❤️</div>
          <h3>Amor incondicional</h3>
          <p>Los animales rescatados suelen ser especialmente agradecidos y leales. Sabrán que les diste una segunda oportunidad.</p>
        </div>
        <div class="impact-card">
          <div class="impact-icon">🌱</div>
          <h3>Impacto social</h3>
          <p>Al adoptar, combates el tráfico de animales y la crueldad. Eres parte del cambio que necesita nuestra sociedad.</p>
        </div>
        <div class="impact-card">
          <div class="impact-icon">🤝</div>
          <h3>Comunidad</h3>
          <p>Formas parte de nuestra red de familias adoptantes. Acceso a orientación veterinaria, eventos y apoyo continuo.</p>
        </div>
      </div>

      <!-- Contador de impacto -->
      <div class="impact-numbers">
        <div class="impact-num">
          <strong class="count" data-target="340">0</strong>
          <span>Animales rescatados</span>
        </div>
        <div class="impact-num">
          <strong class="count" data-target="280">0</strong>
          <span>Adopciones exitosas</span>
        </div>
        <div class="impact-num">
          <strong class="count" data-target="120">0</strong>
          <span>Familias felices</span>
        </div>
        <div class="impact-num">
          <strong class="count" data-target="50">0</strong>
          <span>Voluntarios activos</span>
        </div>
      </div>
    </div>
  </section>


  <!-- =============================================
       FORMULARIO DE CONTACTO
       ============================================= -->
  <section class="contact" id="contacto">
    <div class="container">
      <div class="contact-grid">
        <!-- Información de contacto -->
        <div class="contact-info">
          <p class="section-label">Hablemos</p>
          <h2 class="section-title">¿Listo para adoptar?</h2>
          <p class="contact-desc">Escríbenos y con gusto te orientamos en el proceso de adopción. ¡También aceptamos voluntarios y donaciones!</p>

          <div class="contact-details">
            <div class="contact-item">
              <div class="contact-icon"><i class="fas fa-map-marker-alt"></i></div>
              <div>
                <strong>Ubicación</strong>
                <p>Ciudad de Guatemala, Guatemala</p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon"><i class="fas fa-envelope"></i></div>
              <div>
                <strong>Email</strong>
                <p>hola@piquisvet.org</p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon"><i class="fas fa-phone"></i></div>
              <div>
                <strong>Teléfono</strong>
                <p>+502 5555-1234</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Formulario -->
        <div class="contact-form-wrapper">
          <form class="contact-form" id="contactForm">
            <!-- Campo: Nombre -->
            <div class="form-group">
              <label for="nombre">Tu nombre</label>
              <input type="text" id="nombre" name="nombre" placeholder="Ej. María García" required />
            </div>

            <!-- Campo: Correo -->
            <div class="form-group">
              <label for="email">Correo electrónico</label>
              <input type="email" id="email" name="email" placeholder="tu@correo.com" required />
            </div>

            <!-- Campo: Mensaje -->
            <div class="form-group">
              <label for="mensaje">¿En qué podemos ayudarte?</label>
              <textarea id="mensaje" name="mensaje" rows="5" placeholder="Cuéntanos sobre la mascota que te interesa, o escríbenos cualquier consulta..." required></textarea>
            </div>

            <!-- Botón de envío -->
            <button type="submit" class="btn btn-primary btn-full">
              <i class="fas fa-paper-plane"></i> Enviar mensaje
            </button>

            <!-- Mensaje de éxito (oculto por defecto) -->
            <div class="form-success" id="formSuccess">
              ✅ ¡Mensaje enviado! Nos comunicaremos contigo pronto.
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>


  <!-- =============================================
       FOOTER
       ============================================= -->
  <footer class="footer">
    <div class="footer-top">
      <div class="container footer-grid">
        <!-- Logo y descripción -->
        <div class="footer-col">
          <a href="#inicio" class="logo logo-footer">
            <div class="logo-icon">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="20" cy="26" rx="8" ry="7" fill="white" opacity="0.9"/>
                <ellipse cx="11" cy="18" rx="4" ry="5" fill="white" opacity="0.9"/>
                <ellipse cx="29" cy="18" rx="4" ry="5" fill="white" opacity="0.9"/>
                <ellipse cx="15" cy="12" rx="3" ry="4" fill="white" opacity="0.9"/>
                <ellipse cx="25" cy="12" rx="3" ry="4" fill="white" opacity="0.9"/>
              </svg>
            </div>
            <span class="logo-text">Piquis<em>Vet</em></span>
          </a>
          <p class="footer-desc">Organización sin fines de lucro dedicada al rescate y adopción responsable de mascotas desde 2019.</p>
          <!-- Redes sociales -->
          <div class="social-links">
            <a href="#" class="social-link" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="#" class="social-link" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="#" class="social-link" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
            <a href="#" class="social-link" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
          </div>
        </div>

        <!-- Navegación -->
        <div class="footer-col">
          <h4>Navegación</h4>
          <ul class="footer-links">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#nosotros">Sobre Nosotros</a></li>
            <li><a href="#mascotas">Mascotas en adopción</a></li>
            <li><a href="#impacto">Nuestro impacto</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </div>

        <!-- Contacto -->
        <div class="footer-col">
          <h4>Contáctanos</h4>
          <ul class="footer-contact">
            <li><i class="fas fa-map-marker-alt"></i> Ciudad de Guatemala</li>
            <li><i class="fas fa-envelope"></i> hola@piquisvet.org</li>
            <li><i class="fas fa-phone"></i> +502 5555-1234</li>
            <li><i class="fas fa-clock"></i> Lun - Sáb: 8am - 6pm</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Footer bottom -->
    <div class="footer-bottom">
      <div class="container">
        <p>© 2025 Piquis Vet. Todos los derechos reservados. Hecho con ❤️ por quienes aman a los animales.</p>
      </div>
    </div>
  </footer>


  <!-- Script principal -->
  <script src="js/main.js"></script>
</body>
</html>
