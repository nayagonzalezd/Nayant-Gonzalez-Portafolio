# Naya Gonzalez · Portafolio "El Origen"

> *Todo proyecto inicia con una gran idea.*

Mi portafolio inspirado en El Origen (*Inception*, Christopher Nolan, 2010). La película funciona como metáfora de mi forma de pensar: un recorrido por cinco niveles, donde cada uno representa una parte de mí, de mi historia, mis habilidades y todo lo que soy capaz de crear.

🔗 **Demo:** `https://nayagonzalezd.github.io/Nayant-Gonzalez-Portafolio/`

---

## El concepto

Este portafolio  se **desciende**. Cada sección es un nivel del sueño, con su propia escena de fondo, y al bajar el fondo se pliega y cambia de escena como si la ciudad se doblara sobre sí misma.


| 01 | **La Idea** | Presentación y propuesta de valor: *convierto ideas en experiencias digitales* |
| 02 | **La Arquitecta** | Sobre mí: del marketing digital a la experiencia de usuario y al desarrollo Full Stack |
| 03 | **Herramientas** | Tecnologías por categoría (tarjetas que giran) y línea de tiempo de formación |
| 04 | **Proyectos** | Seis proyectos presentados como libros que abren su ficha |
| 05 | **El Origen** | Contacto, redes, hoja de vida y cierre |

La experiencia empieza con una intro: un **tótem** que gira y la frase *"Todo proyecto inicia con una idea."* El botón **Comenzar** abre el descenso.

---

## Características

**Experiencia visual**
- Fondo continuo con efecto *City Fold*: un panel por nivel que se pliega con el scroll.
- Capa de profundidad con parallax según el movimiento del mouse.
- Polvo de sueño en `<canvas>` y cursor luminoso (solo con mouse).
- Títulos que aparecen letra por letra.
- Botones magnéticos y tarjetas 3D que giran.
- Fondo negro profundo (`#000000`) centralizado en la variable `--ink`.

**Navegación**
- Header, menú móvil tipo hamburguesa y *ascensor* lateral con los niveles 01–05.
- Indicador de progreso en porcentaje y barra superior.
- Atajos de teclado **1–5** para saltar de nivel.
- Enlaces directos por `#hash` (por ejemplo `#fortress`), que saltan la intro.
- El logo regresa a la intro.

**Contenido**
- Línea de tiempo de formación con ficha (carnet) por cada estudio.
- Fichas de proyecto con descripción, desafío, tecnologías y enlaces a GitHub y demo.
- Descarga de la hoja de vida y botón para copiar el correo.
- Historia del concepto con video y soundtrack.

**Accesibilidad y rendimiento**
- Enlace "Saltar al contenido", foco visible y modales con foco atrapado, cierre con `Esc` y foco devuelto.
- Respeta `prefers-reduced-motion`; los efectos de mouse solo se activan con puntero fino.
- Funciona sin JavaScript (`<noscript>`), con textos para lectores de pantalla y `aria-live` en los avisos.
- Imágenes de fondo con `srcset` en WebP y resolución del canvas limitada.

---

## Tecnologías

HTML5 · CSS3 · JavaScript nativo (ES2020). **Sin frameworks, sin build y sin dependencias de instalación.**

Recursos externos cargados por CDN:
- [Google Fonts](https://fonts.google.com/): Playfair Display y Montserrat.
- [Font Awesome 6.5](https://fontawesome.com/): íconos de tecnologías.

---

## Estructura del proyecto

```
.
├── index.html      # Estructura semántica de los 5 niveles y los 3 modales
├── styles.css      # Estilos, organizados en secciones numeradas (ver índice al inicio)
├── script.js       # Comportamiento, datos editables y componentes
├── images/         # Fondos, logos de estudios y proyectos, tótem
├── videos/         # Time.mp4 (modal de inspiración)
└── docs/           # Hoja de vida en PDF
```

`script.js` está dividido en secciones: datos editables, utilidades, intro y navegación, escenario (geometría, polvo y bucle), interacciones, modales y tarjetas/proyectos.

---

## Cómo ejecutarlo

No requiere instalación. Clona el repositorio y sirve la carpeta con cualquier servidor estático:

```bash
git clone <URL-DEL-REPOSITORIO>
cd <carpeta>

# Opción 1: Python
python -m http.server 8000

# Opción 2: Node
npx serve .
```

Luego abre `http://localhost:8000`. Se recomienda un servidor local y no abrir el archivo con `file://`, porque el botón de copiar correo usa la API del portapapeles, que exige un contexto seguro (`https` o `localhost`).

## Proyectos destacados

| Proyecto | Enfoque | Tecnologías |
|---|---|---|
| **Lumina** | E-commerce para una marca de velas, con frontend y backend | HTML, CSS, JavaScript, Java, Spring Boot, MySQL, REST API |
| **Trendy Shop** | Tienda online en trabajo colaborativo | HTML, CSS, JavaScript, Git, GitHub |
| **Logra** | Aplicación de organización personal | HTML, CSS, JavaScript, DOM, Responsive Design |
| **Pokédex** | Consumo y visualización de datos desde una API | HTML, CSS, JavaScript, API REST, Fetch |
| **Inyección de Dependencias** | Componentes desacoplados con interfaces | Java |
| **Agenda Telefónica** | Aplicación de escritorio con patrón MVC | Java, MySQL, Java Swing, Gradle |

Los enlaces a cada repositorio y demo están en la constante `PROJECTS`.

---

## Atajos de teclado

| Tecla | Acción |
|:--:|---|
| `1` – `5` | Ir al nivel correspondiente |
| `Esc` | Cerrar menú o modal |
| `Tab` | Navegar; dentro de un modal el foco queda atrapado |

---

## Créditos e inspiración

- Concepto inspirado en ***El Origen*** (*Inception*), de Christopher Nolan, 2010.
- Soundtrack de inspiración: *Time*, de Hans Zimmer. La música y la película pertenecen a sus respectivos titulares; este proyecto no tiene fines comerciales.
- Tipografías: Playfair Display y Montserrat (Google Fonts). Íconos: Font Awesome.

---

## Autora

**Naya Gonzalez** · Full Stack Java Developer

[GitHub](https://github.com/nayagonzalezd) · [LinkedIn](https://www.linkedin.com/in/nayagonzalezd/)

© 2026 Naya Gonzalez. *Diseñado y desarrollado con intención.*
