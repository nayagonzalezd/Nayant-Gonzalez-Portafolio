// =========================================================
// NAYA GONZALEZ · PORTAFOLIO — comportamiento
// JavaScript nativo, sin dependencias.
//
// Índice:
//  1. Datos editables (CONFIG, STUDIES, PROJECTS)
//  2. Utilidades y bloqueo de scroll
//  3. Intro, navegación y menú
//  4. Escenario: geometría, polvo de sueño y bucle principal
//  5. Interacciones: reveal, botones magnéticos, copiar correo
//  6. Modales (un solo componente para los tres)
//  7. Tarjetas, línea de tiempo y proyectos
// =========================================================

(() => {
  'use strict';

  /* ========== 1. DATOS EDITABLES ========== */

  const CONFIG = {
    email: 'nayis2306@gmail.com',

    // Qué parte de la imagen de fondo se ve en cada nivel (0 = arriba, 1 = abajo).
    // Déjalo en null y se calcula solo: si la imagen es muy larga, reparte una escena por nivel;
    // si no, usa los valores de siempre. Ponlo a mano solo si quieres afinar, ej: [0.1, 0.3, 0.5, 0.7, 0.9]
    focus: null,
  };

  // Formación (línea de tiempo). El orden coincide con data-study="0..5" en el HTML.
  const STUDIES = [
    {
      date: '2010',
      title: 'Técnico en Asistencia Administrativa',
      institution: 'Servicio Nacional de Aprendizaje SENA',
      image: 'images/sena-logo.png',
      description: 'Mi formación en Asistencia Administrativa me permitió desarrollar habilidades de organización, gestión de información, comunicación, resolución de problemas y atención al detalle. Estos conocimientos fortalecen mi pensamiento estructurado y me permiten abordar el desarrollo de software con orden, lógica, responsabilidad y enfoque en las necesidades del usuario.',
    },
    {
      date: '2018',
      title: 'Ingeniera Ambiental',
      institution: 'Universidad ECCI',
      image: 'images/ingenieria-ambiental.png',
      description: 'Mi formación en Ingeniería Ambiental fortaleció mi capacidad de análisis, pensamiento crítico y resolución de problemas. Me permitió comprender procesos complejos, interpretar información y plantear soluciones considerando diferentes variables.',
    },
    {
      date: '2023',
      title: 'Estrategias de Marketing Digital',
      institution: 'Universidad de los Andes',
      image: 'images/uniandes.png',
      description: 'Mi experiencia en marketing digital me permite entender el comportamiento de los usuarios, las necesidades de las marcas y la importancia de crear experiencias digitales intuitivas y atractivas. Integro esta perspectiva con el desarrollo Full Stack para construir soluciones funcionales, centradas en el usuario y alineadas con objetivos de negocio, combinando tecnología, estrategia, creatividad y comunicación.',
    },
    {
      date: 'Septiembre 2026',
      title: 'Full Stack Java Developer',
      institution: 'Generation Colombia',
      image: 'images/generationorg_logo.jpg',
      description: 'Un nuevo nivel en mi camino hacia el desarrollo de software. Una experiencia de aprendizaje intensiva enfocada en construir soluciones tecnológicas, trabajar colaborativamente y fortalecer mis habilidades como desarrolladora.',
    },
    {
      date: 'Octubre 2026',
      title: 'Programación Web Básica con HTML, CSS y JavaScript',
      institution: 'Centro Virtual de Aprendizaje · Tecnológico de Monterrey',
      image: 'images/cva.jpg',
      description: 'Fundamentos del desarrollo web enfocados en la creación de interfaces mediante HTML, CSS y JavaScript, combinando estructura, diseño, interactividad y adaptabilidad para construir experiencias digitales funcionales y centradas en el usuario.',
    },
    {
      date: 'Diciembre 2026',
      title: 'Marketing digital y finanzas con enfoque en Inteligencia Artificial',
      institution: 'Kuepa Edutech',
      image: 'images/kuepa.png',
      description: 'Exploración de estrategias de marketing digital, fundamentos financieros y aplicación de herramientas de Inteligencia Artificial para el análisis de datos, automatización de tareas, generación de ideas y optimización de procesos. Una experiencia que fortalece mi capacidad para conectar tecnología, estrategia y toma de decisiones basada en información.',
    },
  ];

  // Proyectos. El orden coincide con data-project="0..5" en el HTML.
  // Si un proyecto no tiene `demo` o `github`, ese botón se oculta solo.
  const PROJECTS = [
    {
      name: 'Lumina',
      category: 'Full Stack',
      image: 'images/lumina-logo.png',
      description: 'Una experiencia de comercio electrónico desarrollada para una marca de velas, integrando diseño visual, catálogo de productos y funcionalidades orientadas a una experiencia de compra intuitiva.',
      challenge: 'Construir una experiencia digital que conectara la identidad de una marca con una tienda funcional, integrando frontend, backend, gestión de productos y persistencia de información.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Java', 'Spring Boot', 'MySQL', 'REST API'],
      github: 'https://github.com/argie-fullstack-java-generation-ch14/lumina-backend',
      demo: 'https://argie-fullstack-java-generation-ch14.github.io/lumina/',
    },
    {
      name: 'Trendy Shop',
      category: 'E-commerce',
      image: 'images/trendy-logo.png',
      description: 'Proyecto colaborativo enfocado en el desarrollo de una experiencia de tienda online, trabajando en la construcción de interfaces y funcionalidades para presentar productos de forma atractiva y organizada.',
      challenge: 'Participar en un entorno de desarrollo colaborativo, organizar tareas, integrar componentes y construir una experiencia digital coherente con los objetivos de una tienda online.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub', 'Teamwork'],
      github: 'https://github.com/argie-fullstack-java-generation-ch14/trendy-shop',
      demo: 'https://argie-fullstack-java-generation-ch14.github.io/trendy-shop/',
    },
    {
      name: 'Logra',
      category: 'Productividad',
      image: 'images/logra-logo.png',
      description: 'Una aplicación de organización personal creada para gestionar tareas, organizar actividades y visualizar pendientes en un entorno amigable. Un proyecto que combina productividad, diseño e interactividad.',
      challenge: 'Transformar la necesidad de organizar actividades en una interfaz clara, intuitiva y funcional, utilizando lógica de programación e interacción dinámica con el usuario.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'DOM', 'Responsive Design'],
      github: 'https://github.com/nayagonzalezd/Logra--proyecto--individual-',
      demo: 'https://nayagonzalezd.github.io/Logra--proyecto--individual-/pages/index.html',
    },
    {
      name: 'Pokédex',
      category: 'Experiencia con API',
      image: 'images/pokedex-logo.png',
      description: 'Una aplicación web inspirada en el universo Pokémon que explora la consulta y visualización dinámica de información, permitiendo interactuar con datos obtenidos mediante una API.',
      challenge: 'Consumir información externa, interpretar respuestas de una API y mostrar los datos dinámicamente en una interfaz web utilizando JavaScript.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'API REST', 'Fetch'],
      github: 'https://github.com/Juanm520/Lab-Pokedex.git',
      demo: 'https://nayagonzalezd.github.io/Lab-Pokedex/',
    },
    {
      name: 'Inyección de Dependencias',
      category: 'Java',
      image: 'images/m.png', // imagen provisional
      description: 'Aplicación de Inyección de Dependencias para reducir el acoplamiento entre componentes y mejorar la modularidad, mantenibilidad y reutilización del código.',
      // Texto ajustado: el original hablaba de bases de datos y SQL, que no corresponde a este proyecto.
      challenge: 'Diseñar componentes desacoplados a partir de interfaces e inyección de dependencias, para que el código sea más modular, fácil de mantener y de reutilizar.',
      technologies: ['Java'],
      github: 'https://github.com/KristianKnt/-Laboratorio-Interfaces-e-Inyecci-n-de-Dependencias.git',
    },
    {
      name: 'Agenda Telefónica',
      category: 'Java Swing',
      image: 'images/m.png', // imagen provisional
      description: 'Aplicación de escritorio desarrollada en Java que permite gestionar una agenda telefónica mediante una interfaz gráfica, aplicando el patrón arquitectónico MVC (Modelo-Vista-Controlador).',
      challenge: 'Aplicar el patrón MVC en una aplicación de escritorio, con interfaz gráfica en Java Swing, persistencia en MySQL y el proyecto gestionado con Gradle.',
      technologies: ['Java', 'MySQL', 'Java Swing', 'Gradle'],
      github: 'https://github.com/KristianKnt/hackaton-2-agenda-telefonica.git',
    },
  ];

  /* ========== 2. UTILIDADES Y BLOQUEO DE SCROLL ========== */

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const lerp  = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad2  = n => String(n).padStart(2, '0');

  const root = document.documentElement;
  const RM   = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // El scroll se bloquea mientras haya al menos un motivo: intro, menú o modal.
  const locks = new Set(['intro']);
  function setLock(reason, on) {
    on ? locks.add(reason) : locks.delete(reason);
    root.classList.toggle('is-locked', locks.size > 0);
  }

  const levels   = $$('.level');

  /* City Fold: usa las ilustraciones originales, una por sección. */
  const foldImages = [
    'images/seccion banner.png',
    'images/seccion la arquitecta.png',
    'images/seccion herramientas.png',
    'images/seccion proyectos.png',
    'images/secion el origen.png',
  ];
  const foldPanels = levels.map((section, index) => {
    const panel = document.createElement('div');
    panel.className = 'city-fold';
    panel.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img');
    img.alt = '';
    img.decoding = 'async';
    img.src = foldImages[index];
    panel.append(img);
    section.prepend(panel);
    return { section, panel, img };
  });
  let foldFramePending = false;
  function updateCityFold() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const mobile = window.matchMedia('(max-width: 600px)').matches;
    const h = mobile ? 1.1 : 1.4;
    foldPanels.forEach(({section, panel, img}) => {
      const rect = section.getBoundingClientRect();
      const d = vh - rect.top;
      const p = clamp(d / (vh + rect.height), 0, 1);
      const phase = p * (h + 1);
      const a = clamp(1 - phase, 0, 1);
      const b = clamp(phase - h, 0, 1);
      const tl = `${(20.833 * a).toFixed(3)}% ${(10 * a).toFixed(3)}%`;
      const tr = `${(100 - 20.833 * a).toFixed(3)}% ${(20 * a).toFixed(3)}%`;
      const br = `${(100 - 20.833 * b).toFixed(3)}% ${(100 - 20 * b).toFixed(3)}%`;
      const bl = `${(20.833 * b).toFixed(3)}% ${(100 - 10 * b).toFixed(3)}%`;
      panel.style.setProperty('--fold-tl', tl);
      panel.style.setProperty('--fold-tr', tr);
      panel.style.setProperty('--fold-br', br);
      panel.style.setProperty('--fold-bl', bl);
      img.style.setProperty('--fold-image-y', `${(-20 + 40 * p).toFixed(2)}%`);
    });
  }
  function scheduleCityFold() {
    if (foldFramePending) return;
    foldFramePending = true;
    requestAnimationFrame(() => {
      foldFramePending = false;
      updateCityFold();
    });
  }
  window.addEventListener('scroll', scheduleCityFold, { passive: true });
  window.addEventListener('resize', scheduleCityFold, { passive: true });
  updateCityFold();
  const dream    = $('#dream');
  const rig      = $('#rig');
  const header   = $('#header');
  const hudDepth = $('#hud-depth');
  const bar      = $('#progress');
  const elev     = $('#elevator');
  const cursorEl = $('#cursor');
  const toastEl  = $('#toast');

  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* --- Títulos letra por letra ---
     Cada letra se envuelve en un <span class="ch"> y el CSS la anima con un pequeño retraso
     (--i) respecto a la anterior. Las palabras no se parten a mitad de línea, y los lectores
     de pantalla reciben el texto completo en un <span class="sr-only">. */
  function splitTitle(el, tintAll = false) {
    const label = el.textContent.replace(/\s+/g, ' ').trim();
    let n = 0;

    const letters = (text, tint) => {
      const frag = document.createDocumentFragment();
      const len = text.replace(/\s/g, '').length;
      let k = 0;

      text.split(/(\s+)/).forEach(chunk => {
        if (!chunk) return;
        if (/^\s+$/.test(chunk)) { frag.append(' '); return; }

        const word = document.createElement('span');
        word.className = 'word';
        word.setAttribute('aria-hidden', 'true');

        for (const ch of chunk) {
          const s = document.createElement('span');
          s.className = 'ch';
          s.textContent = ch;
          s.style.setProperty('--i', n++);
          // --p (0→1) reparte el degradado lila→violeta a lo largo de la palabra resaltada
          if (tint) s.style.setProperty('--p', len > 1 ? (k / (len - 1)).toFixed(3) : 0);
          k++;
          word.append(s);
        }
        frag.append(word);
      });
      return frag;
    };

    const out = document.createDocumentFragment();
    el.childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        out.append(letters(node.textContent, tintAll));
      } else if (node.nodeType === Node.ELEMENT_NODE) {   // <em>: parte resaltada
        const shell = node.cloneNode(false);
        shell.classList.add('tint');
        shell.append(letters(node.textContent, true));
        out.append(shell);
      }
    });

    el.replaceChildren(out);
    if (tintAll) el.classList.add('tint');

    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = label;
    el.prepend(sr);
  }

  $$('.level h2').forEach(h => splitTitle(h));
  $$('#h-city .split').forEach(s => splitTitle(s, s.classList.contains('alt')));

  /* ========== 3. INTRO, NAVEGACIÓN Y MENÚ ========== */

  const loader   = $('#loader');
  const enterBtn = $('#enter');
  const menu     = $('#menu');
  const menuBtn  = $('#menu-toggle');

  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú de niveles' : 'Abrir menú de niveles');
    setLock('menu', open);
    if (open) $('a', menu).focus();
  }
  const closeMenu = () => { if (!menu.hidden) setMenu(false); };

  menuBtn.addEventListener('click', () => setMenu(menu.hidden));

  // Si la pantalla crece y desaparece el botón del menú, ciérralo.
  matchMedia('(min-width: 901px)').addEventListener('change', e => e.matches && closeMenu());

  function goTo(i) {
    const el = levels[clamp(i, 0, levels.length - 1)];
    if (!el) return;

    if (el.id === 'city') {
      scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
    } else {
      // Al navegar, centrar la sección en el viewport para que el panel City Fold
      // quede completamente desplegado y el contenido no aterrice cortado.
      const rect = el.getBoundingClientRect();
      const target = window.scrollY + rect.top + rect.height / 2 - (window.innerHeight / 2);
      scrollTo({ top: Math.max(0, target), behavior: RM ? 'auto' : 'smooth' });
    }
  }

  let enterTimer;

  function enter(startAt = -1) {
    if (root.classList.contains('entered')) return;

    setLock('intro', false);
    loader.setAttribute('aria-hidden', 'true');

    // Dos frames para que el navegador pinte el estado inicial antes de animar.
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('entered')));

    enterTimer = setTimeout(() => {
      loader.hidden = true;
      measure();
      if (startAt > 0) levels[startAt].scrollIntoView({ block: 'start' });
      $('#main').focus({ preventScroll: true });
    }, 1500);
  }

  enterBtn.addEventListener('click', () => enter());

  // Volver a la intro: "Todo proyecto inicia con una idea." y el tótem girando.
  function backToIntro() {
    clearTimeout(enterTimer);
    closeMenu();
    activeModal?.close();

    scrollTo({ top: 0, behavior: 'instant' });
    history.replaceState(null, '', location.pathname + location.search);

    loader.hidden = false;
    loader.setAttribute('aria-hidden', 'false');
    void loader.offsetWidth;            // fuerza el repintado para que la intro "regrese" con animación
    root.classList.remove('entered');   // los títulos vuelven a su estado inicial y se animan al re-entrar
    setLock('intro', true);
    enterBtn.focus({ preventScroll: true });
  }

  $('#logo-home').addEventListener('click', e => {
    e.preventDefault();
    backToIntro();
  });

  // Todos los enlaces con data-level (header, menú, ascensor, botones del hero)
  $$('a[data-level]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      closeMenu();
      goTo(+a.dataset.level);
      history.replaceState(null, '', a.getAttribute('href'));
    });
  });

  $('#surface').addEventListener('click', () => goTo(0));

  // Si llegan con un #enlace directo, saltamos la intro.
  const hashLevel = levels.findIndex(l => l.id === location.hash.slice(1));
  if (hashLevel >= 0) {
    enter(hashLevel);
  } else {
    enterBtn.focus({ preventScroll: true });
  }

  /* ========== 4. ESCENARIO: GEOMETRÍA, POLVO Y BUCLE ========== */

  let vw = innerWidth;
  let vh = innerHeight;
  let imgH = 0;
  let docMax = 1;
  let centers = [];

  function measure() {
    vw = innerWidth;
    vh = innerHeight;
    imgH = dream.offsetHeight;

    centers = levels.map(l => {
      const r = l.getBoundingClientRect();
      return r.top + scrollY + r.height / 2;
    });

    docMax = Math.max(1, root.scrollHeight - vh);
    sizeCanvas();
  }

  // Dónde mirar de la imagen (0–1 de su altura) en cada nivel.
  const LEGACY_FOCUS = [0.30, 0.50, 0.68, 0.87, 1.00];
  let FOCUS = CONFIG.focus || LEGACY_FOCUS;

  // La imagen de fondo puede ser tan larga como quieras: tomamos su proporción real.
  const dreamImg = $('img', dream);

  function syncDreamImage() {
    if (!dreamImg.naturalWidth) return;
    const ratio = dreamImg.naturalWidth / dreamImg.naturalHeight;
    dream.style.setProperty('--ar', ratio);

    // Imagen muy larga (una escena por nivel): reparte el foco en partes iguales
    if (!CONFIG.focus) {
      FOCUS = ratio < 0.6 ? levels.map((_, i) => (i + 0.5) / levels.length) : LEGACY_FOCUS;
    }
    measure();
  }

  // Posición fraccionaria entre niveles (0 = primero, 4 = último).
  function levelPos(y) {
    const mid = y + vh / 2;
    if (mid <= centers[0]) return 0;

    for (let i = 0; i < centers.length - 1; i++) {
      if (mid < centers[i + 1]) {
        return i + (mid - centers[i]) / (centers[i + 1] - centers[i]);
      }
    }
    return centers.length - 1;
  }

  function focusAt(pos) {
    const i = clamp(Math.floor(pos), 0, FOCUS.length - 2);
    const t = clamp(pos - i, 0, 1);
    const eased = t * t * (3 - 2 * t);
    return lerp(FOCUS[i], FOCUS[i + 1], eased);
  }

  /* --- Polvo de sueño (canvas) --- */

  const canvas = $('#dust');
  const ctx = canvas.getContext('2d');
  let dots = [];
  let dpr = 1;

  function sizeCanvas() {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = vw * dpr;
    canvas.height = vh * dpr;

    const n = vw < 760 ? 34 : 78;
    if (dots.length !== n) {
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * vw,
        y: Math.random() * vh,
        r: Math.random() * 1.6 + 0.4,
        v: Math.random() * 0.25 + 0.06,
        dx: (Math.random() - 0.5) * 0.2,
        a: Math.random() * 0.6 + 0.15,
        t: Math.random() * 6.28,
      }));
    }
  }

  function drawDust(vel) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);
    ctx.globalCompositeOperation = 'lighter';

    for (const p of dots) {
      p.y -= p.v + vel * 0.35;
      p.x += p.dx;
      p.t += 0.02;

      if (p.y < -8) { p.y = vh + 8; p.x = Math.random() * vw; }
      if (p.y > vh + 8) p.y = -8;
      if (p.x < -8) p.x = vw + 8;
      else if (p.x > vw + 8) p.x = -8;

      const a = p.a * (0.6 + 0.4 * Math.sin(p.t));
      ctx.beginPath();
      ctx.fillStyle = `rgba(214,190,255,${a.toFixed(3)})`;
      ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fill();
    }
  }

  /* --- Estado del bucle --- */

  const cur = { ty: 0, rx: 0, ry: 0, px: 0, cx: -999, cy: -999 };
  const tgt = { rx: 0, ry: 0, px: 0, cx: -999, cy: -999 };

  let lastY = scrollY;
  let vel = 0;
  let activeIdx = -1;
  let lastPercent = -1;
  let lastHeaderY = scrollY;
  let headerHidden = false;

  // Cursor luminoso y parallax (solo con mouse)
  if (FINE) {
    addEventListener('pointermove', e => {
      const nx = e.clientX / vw - 0.5;
      const ny = e.clientY / vh - 0.5;

      if (!RM) {
        tgt.ry = nx * 5;
        tgt.rx = -ny * 3.5;
        tgt.px = -nx * 24;
      }
      tgt.cx = e.clientX;
      tgt.cy = e.clientY;
      cursorEl.classList.add('on');
    }, { passive: true });

    document.addEventListener('pointerleave', () => cursorEl.classList.remove('on'));
  }

  const NAMES = ['La Idea', 'La Arquitecta', 'Herramientas', 'Proyectos', 'El Origen'];

  function setActive(i) {
    activeIdx = i;
    root.dataset.level = i;
    document.title = i === 0
      ? 'Naya Gonzalez · Full Stack Java Developer'
      : `${NAMES[i]} · Naya Gonzalez`;

    $$('a[data-level]', elev).forEach(a => {
      +a.dataset.level === i
        ? a.setAttribute('aria-current', 'true')
        : a.removeAttribute('aria-current');
    });

    $$('.header-nav a').forEach(a => a.classList.toggle('current', +a.dataset.level === i));
  }

  function frame() {
    const y = scrollY;

    vel = lerp(vel, y - lastY, 0.18);
    lastY = y;

    const pos = levelPos(y);
    const fy = focusAt(pos);

    // Desplazamiento vertical de la imagen según el nivel
    const ty = clamp(-(fy * imgH - vh / 2), -(imgH - vh), 0);
    cur.ty = RM ? ty : lerp(cur.ty, ty, 0.1);
    cur.rx = lerp(cur.rx, tgt.rx, 0.06);
    cur.ry = lerp(cur.ry, tgt.ry, 0.06);
    cur.px = lerp(cur.px, tgt.px, 0.06);

    dream.style.transform = `translate3d(${cur.px.toFixed(2)}px,${cur.ty.toFixed(2)}px,0)`;
    rig.style.transform = `rotateX(${cur.rx.toFixed(3)}deg) rotateY(${cur.ry.toFixed(3)}deg)`;

    // Nivel activo
    const idx = clamp(Math.round(pos), 0, levels.length - 1);
    if (idx !== activeIdx) setActive(idx);

    // Progreso general
    const p = clamp(y / docMax, 0, 1);
    bar.style.transform = `scaleX(${p.toFixed(4)})`;
    elev.style.setProperty('--p', clamp(pos / (levels.length - 1), 0, 1).toFixed(4));

    const percent = Math.round(p * 100);
    if (percent !== lastPercent) {
      lastPercent = percent;
      hudDepth.textContent = `${percent}%`;
    }

    // Header: se esconde al bajar, vuelve al subir
    const dy = y - lastHeaderY;
    if (Math.abs(dy) > 6) {
      const hide = dy > 0 && y > 140 && menu.hidden;
      if (hide !== headerHidden) {
        headerHidden = hide;
        header.classList.toggle('hide', hide);
      }
      lastHeaderY = y;
    }

    // Cursor luminoso
    if (FINE) {
      cur.cx = lerp(cur.cx < -900 ? tgt.cx : cur.cx, tgt.cx, 0.12);
      cur.cy = lerp(cur.cy < -900 ? tgt.cy : cur.cy, tgt.cy, 0.12);
      cursorEl.style.transform = `translate3d(${cur.cx.toFixed(1)}px,${cur.cy.toFixed(1)}px,0)`;
    }

    if (!RM) drawDust(vel);

    requestAnimationFrame(frame); // el navegador pausa esto solo en pestañas ocultas
  }

  // Re-medir cuando cambia el tamaño de la ventana o del contenido (fuentes, imágenes…)
  let resizeTimer;
  const remeasure = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(measure, 120); };
  addEventListener('resize', remeasure);
  new ResizeObserver(remeasure).observe(document.body);

  measure();
  setActive(0);
  requestAnimationFrame(frame);

  dreamImg.complete ? syncDreamImage() : dreamImg.addEventListener('load', syncDreamImage);

  /* ========== 5. INTERACCIONES ========== */

  // Aparición al hacer scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  $$('.reveal').forEach(el => io.observe(el));

  // Botones magnéticos (solo con mouse y sin movimiento reducido)
  if (FINE && !RM) {
    $$('.magnetic').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${(dx * 0.22).toFixed(1)}px,${(dy * 0.3).toFixed(1)}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ========== 6. MODALES ========== */

  // Un solo componente para los tres modales: abrir/cerrar, overlay, Escape,
  // bloqueo de scroll, foco atrapado y foco devuelto a quien lo abrió.
  let activeModal = null;

  function createModal(el, { onClose } = {}) {
    let opener = null;
    const closeBtn = $('.modal-close', el);

    const api = {
      el,
      open() {
        if (activeModal) return;
        opener = document.activeElement;
        activeModal = api;
        el.classList.add('is-open');
        el.setAttribute('aria-hidden', 'false');
        setLock('modal', true);
        closeBtn.focus({ preventScroll: true });
      },
      close() {
        if (activeModal !== api) return;
        activeModal = null;
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
        setLock('modal', false);
        onClose?.();
        opener?.focus?.({ preventScroll: true });
      },
    };

    el.addEventListener('click', e => {
      if (e.target.closest('[data-close]')) api.close();
    });

    return api;
  }

  function trapFocus(e) {
    const items = $$('a[href], button:not([disabled]), video[controls]', activeModal.el)
      .filter(n => n.offsetParent !== null);
    if (!items.length) return;

    const first = items[0];
    const last = items[items.length - 1];
    const inside = activeModal.el.contains(document.activeElement);

    if (!inside || (e.shiftKey && document.activeElement === first)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  // Un único manejador de teclado para toda la página
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === 'Escape') {
      activeModal ? activeModal.close() : closeMenu();
    } else if (e.key === 'Tab' && activeModal) {
      trapFocus(e);
    } else if (locks.size === 0 && e.key >= '1' && e.key <= '5') {
      goTo(+e.key - 1); // atajos 1–5 para saltar de nivel
    }
  });

  /* ========== 7. TARJETAS, LÍNEA DE TIEMPO Y PROYECTOS ========== */

  // Tarjetas de habilidades que giran
  $$('.skill-card').forEach(card => {
    card.addEventListener('click', () => {
      const flipped = card.classList.toggle('flipped');
      card.setAttribute('aria-pressed', String(flipped));
    });
  });

  // --- Historia del proyecto ---
  const video = $('#inspiration-video');
  const inspiration = createModal($('#inspiration-modal'), {
    onClose() {
      video.pause();
      video.currentTime = 0;
    },
  });
  $('#inspiration-trigger').addEventListener('click', inspiration.open);

  // --- Formación ---
  const study = createModal($('#studyModal'));
  const studyImg = $('#studyModalImage');

  function openStudy(i) {
    const s = STUDIES[i];
    if (!s) return;

    $('#studyModalDate').textContent = s.date;
    $('#studyModalTitle').textContent = s.title;
    $('#studyModalInstitution').textContent = s.institution;
    $('#studyModalDescription').textContent = s.description;

    studyImg.onerror = () => { studyImg.hidden = true; };
    studyImg.src = s.image;
    studyImg.alt = `Logo de ${s.institution}`;
    studyImg.hidden = false;

    study.open();
  }

  // Los textos visibles de cada punto salen de STUDIES (una sola fuente de verdad)
  $$('.journey-point').forEach(point => {
    const i = +point.dataset.study;
    const s = STUDIES[i];
    if (!s) return;

    $('.journey-label', point).textContent = s.title;
    point.setAttribute('aria-label', `${s.date}: ${s.title}`);
    point.addEventListener('click', () => openStudy(i));
  });

  // --- Proyectos ---
  const books = $$('.project-book');
  const project = createModal($('#projectModal'), {
    onClose: () => books.forEach(b => b.classList.remove('is-selected')),
  });

  const pImg = $('#projectModalImage');
  const pSymbol = $('#projectModalSymbol');
  const pGithub = $('#projectGithub');
  const pDemo = $('#projectDemo');

  // Un enlace sin URL se oculta en vez de quedar como botón muerto
  function setLink(link, url) {
    link.hidden = !url;
    if (url) link.href = url;
  }

  function openProject(i) {
    const p = PROJECTS[i];
    if (!p) return;

    $('#projectModalNumber').textContent = `Proyecto ${pad2(i + 1)}`;
    $('#projectModalCategory').textContent = p.category;
    $('#projectModalTitle').textContent = p.name;
    $('#projectModalDescription').textContent = p.description;
    $('#projectModalChallenge').textContent = p.challenge;
    $('#projectModalCount').textContent = `${pad2(i + 1)} / ${pad2(PROJECTS.length)}`;

    // Imagen del proyecto; si falla o no existe, se muestra el símbolo ✦
    const showSymbol = () => { pImg.hidden = true; pSymbol.hidden = false; };
    if (p.image) {
      pImg.onerror = showSymbol;
      pImg.src = p.image;
      pImg.alt = `Logo de ${p.name}`;
      pImg.hidden = false;
      pSymbol.hidden = true;
    } else {
      showSymbol();
    }

    $('#projectModalTech').replaceChildren(
      ...p.technologies.map(t => Object.assign(document.createElement('li'), { textContent: t }))
    );

    setLink(pGithub, p.github);
    setLink(pDemo, p.demo);

    books.forEach(b => b.classList.toggle('is-selected', +b.dataset.project === i));
    project.open();
  }

  books.forEach(book => {
    book.addEventListener('click', () => openProject(+book.dataset.project));
  });
})();

function copyEmail() {
    const email = "nayis2306@gmail.com";

    navigator.clipboard.writeText(email)
        .then(() => {
            showToast("Correo copiado");
        })
        .catch(() => {
            showToast("No se pudo copiar el correo");
        });
}