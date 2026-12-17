# CyberHub

Aplicación web interactiva de ciberseguridad: glosario de amenazas con buscador, vulnerabilidades explotadas en tiempo real (catálogo CISA KEV) y formulario para reportar incidentes.

- **Web publicada:** https://cyberhub-rouge.vercel.app
- **Repositorio:** https://github.com/Thrallox/cyberhub

Proyecto End Term del módulo **M04 · Lenguajes de marcas y sistemas de gestión de información**, desarrollado con **HTML5, CSS3 y JavaScript Vanilla**, sin librerías, frameworks ni CMS.

![Vista de escritorio de CyberHub](assets/capturas/escritorio.png)

## 1. Planificación

| Requisito | Respuesta |
|---|---|
| **Temática** | Ciberseguridad al día: guía práctica de amenazas, alertas de vulnerabilidades en tiempo real y cómo reportar incidentes. |
| **Objetivo** | Que el usuario pueda **buscar y filtrar** amenazas y ver cómo protegerse, **consultar en tiempo real** las últimas vulnerabilidades explotadas, **reportar un incidente** con un formulario validado y **adaptar la vista** (modo oscuro y tamaño de texto). |
| **Target** | Usuarios no técnicos y pequeñas empresas (estudiantes, teletrabajadores, familias, personal de oficina) que quieren protegerse, y técnicos IT que revisan qué vulnerabilidades hay que parchear primero. |
| **Alcance** | Nacional: contenido en castellano pensado para España. Los datos de la API son globales. |
| **Nombre del sitio** | CyberHub |
| **Logo del sitio** | [`assets/logo.svg`](assets/logo.svg): escudo verde con una cerradura. También es el favicon. |
| **Paleta de colores** | Estilo **terminal**, oscuro por defecto y con tema claro opcional. Colores de [Material Design](https://www.materialpalette.com/green/cyan): primario **Green A400** `#00E676` (hover Green A700 `#00C853`) y acento **Cyan 300** `#4DD0E1`. Neutros de consola: fondo `#0D1117`, superficie `#161B22`, texto `#E6EDF3`, texto secundario `#9DA7B3`, divisor `#30363D`. Estados: error `#FF7B72`, aviso `#E3B341`, éxito `#56D364`. |
| **Nombre y URL API externa** | **CISA Known Exploited Vulnerabilities (KEV) Catalog**. Endpoint: `https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json` (repositorio oficial de CISA en GitHub; pública, sin clave y con CORS). |
| **Tipografía principal** | **JetBrains Mono** 700 (monoespaciada, estética de terminal). H1: 28px en móvil y 36px en escritorio, H2: 22px, H3: 18px. |
| **Tipografía secundaria** | **IBM Plex Sans** 400/600, párrafo 16px (1rem), interlineado 1.6. |
| **Repositorio GitHub** | https://github.com/Thrallox/cyberhub |
| **Despliegue Vercel** | https://cyberhub-rouge.vercel.app |

## 2. Bocetos

Diseño previo de la arquitectura de la web, primero para móvil (Mobile-First) y después para escritorio.

| Móvil | Escritorio |
|---|---|
| ![Boceto móvil](assets/boceto-mobile.jpg) | ![Boceto escritorio](assets/boceto-escritorio.jpg) |

## 3. Funcionamiento

La web es una sola página dividida en cinco secciones. El menú marca en todo momento la sección que se está viendo.

### Cabecera y navegación
Logotipo, botones **A− / A+** para cambiar el tamaño del texto, conmutador de **modo oscuro / claro** (las dos preferencias se guardan en el navegador) y menú. En móvil el menú se **colapsa** en un botón hamburguesa.

| Móvil con el menú desplegado | Tema claro |
|---|---|
| ![Menú en móvil](assets/capturas/movil-menu.png) | ![Tema claro](assets/capturas/tema-claro.png) |

### 01 · Glosario de amenazas (buscador y filtros)
Doce amenazas (phishing, ransomware, MITM, inyección SQL…) que se generan desde JavaScript. El **buscador filtra en tiempo real** mientras se escribe, sin distinguir tildes ni mayúsculas, y los **filtros por categoría** se combinan con la búsqueda. Un contador indica cuántas se muestran. Cada tarjeta tiene un panel **colapsable** «Cómo protegerte» y un botón despliega o colapsa todas a la vez.

![Búsqueda y filtro en el glosario](assets/capturas/filtro.png)

### 02 · Vulnerabilidades explotadas ahora mismo (API externa)
Petición **asíncrona** con `fetch` + `async/await` al catálogo KEV de CISA, envuelta en **`try...catch`**. Mientras responde se muestra un indicador de carga; al terminar, un mensaje confirma la hora de la actualización y, si falla (sin conexión, error del servidor o tiempo agotado), un aviso claro con botón **Reintentar** que conserva los últimos datos cargados. Se puede elegir cuántas mostrar (6, 12 o 24) y actualizar los datos. Para ver el estado de error, añade `?simularError` a la URL.

| Datos cargados | Estado de error |
|---|---|
| ![Vulnerabilidades cargadas desde la API](assets/capturas/api.png) | ![Aviso de error con botón Reintentar](assets/capturas/api-error.png) |

### 03 · Buenas prácticas (tabla)
Tabla accesible (`caption`, `thead`, `tbody`, `scope`) con seis medidas, qué protegen y su prioridad. En pantallas pequeñas se desplaza en horizontal dentro de su caja.

### 04 · Reportar un incidente (formulario)
Seis campos con etiqueta asociada (`label for` + `id`), entre ellos un **desplegable** con el tipo de incidente. Validación nativa (`required`, `type="email"`, `minlength`, fecha máxima hoy) mostrada **en tiempo real**: borde verde o rojo y mensaje en castellano bajo cada campo. El botón **Enviar** permanece deshabilitado hasta que todo es válido; al enviar se muestra un código de seguimiento sin recargar la página. *Es una demostración: los datos no se envían a ningún servidor.*

| Validación en tiempo real | Reporte enviado |
|---|---|
| ![Errores de validación](assets/capturas/formulario-errores.png) | ![Reporte enviado con código](assets/capturas/formulario-ok.png) |

## 4. Requisitos técnicos y dónde se cumplen

| Requisito | Implementación |
|---|---|
| Metadatos | `charset`, `viewport`, `description`, título, favicon y scripts con `defer` en el `<head>` |
| Estructura semántica | `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`; un único `h1`, `h2` por sección y `h3` en tarjetas |
| Accesibilidad | enlace «Saltar al contenido», `alt` en imágenes, `aria-label`, `aria-expanded`, `aria-live`, foco visible |
| Mobile-First | estilos base para móvil y `@media (min-width: 40rem)` y `(min-width: 64rem)` para tablet y escritorio |
| Grid y Flexbox | Grid para la página (`grid-template-areas`) y las rejillas de tarjetas; Flexbox dentro de los componentes |
| Variables CSS | colores, tipografías, espaciados y bordes en `:root`; el tema claro solo redefine variables |
| Unidades y espaciado | `rem`, `%`, `vh`; escala de 8px (mín. 8px entre elementos y 16px con los bordes); objetivos táctiles de 48×48px |
| Principios de UX | feedback en hover/foco, validación en tiempo real, estilos consistentes, jerarquía visual y menú con sección activa |
| JavaScript | buscador y filtros, colapso de menú y tarjetas, modo oscuro y tamaño de texto, API con `async/await` y `try...catch` |
| Seguridad | los datos se insertan con `textContent` (nunca `innerHTML`) para evitar XSS; enlaces externos con `rel="noopener"` |
| Despliegue | Vercel vinculado al repositorio: cada `git push` a `main` publica la web automáticamente |

## 5. Estructura del proyecto

```
/
├── index.html              Documento HTML principal
├── README.md               Documentación del proyecto
├── css/
│   └── styles.css          Hoja de estilos (variables, layout, componentes, media queries)
├── js/
│   ├── data.js             Datos del glosario de amenazas
│   ├── main.js             Interfaz: tema, texto, menú, glosario y formulario
│   └── api.js              Consumo de la API CISA KEV
└── assets/
    ├── logo.svg            Logotipo y favicon
    ├── hero.svg            Ilustración de portada
    ├── boceto-mobile.jpg
    ├── boceto-escritorio.jpg
    └── capturas/           Capturas de este README
```

Para verlo en local basta con abrir `index.html` en el navegador.

## 6. Declaración Transparente de IA

He usado **Claude (Anthropic)** como asistente durante todo el proyecto, en una conversación continua en la que he decidido cada aspecto: cuestionando sus recomendaciones y su forma de hacer las cosas, y proponiendo cambios. Lo declaro con detalle porque la mayor parte del código la ha generado la IA, y quiero que quede claro qué ha hecho ella y qué he hecho yo.

### Para qué la he usado

| Fase | Qué hizo la IA | Qué hice yo |
|---|---|---|
| Planificación | Propuso temáticas de ciberseguridad y APIs públicas sin clave, y comprobó que la API de CISA permite peticiones desde el navegador (CORS). | Elegí la temática, el público y el alcance. |
| Diseño | Explicó principios de diseño y usabilidad, propuso tres estilos visuales y dibujó los bocetos (wireframes) móvil y escritorio. | Entendí cómo se piensa una web al diseñarla y qué hay que tener en cuenta. Elegí un estilo más «cyber» y, al ver el resultado, fuimos haciendo ajustes hasta llegar al estilo «terminal». |
| HTML | Me ayudó a generar el HTML y me explicó las distintas etiquetas y cómo funcionan. | Escribí yo el `<head>` y la cabecera, y ajusté otras partes; revisó mi código y corregí los errores que me señaló. También me apoyé mucho en [lenguajehtml.com](https://lenguajehtml.com/), que pienso seguir usando para practicar. |
| CSS | Generó `styles.css` (variables, Grid, Flexbox, componentes, *media queries* y el rediseño) y me explicó cómo se conecta con el HTML a través de clases e identificadores. | Hice pruebas para entender el sistema de variables y cómo se ordena y se divide todo en secciones (cambiar variables y ver la rejilla y los puntos de corte con las DevTools). |
| JavaScript | Generó `data.js`, `main.js` y `api.js`, incluida la función de filtrado. | Probé cada funcionalidad y detecté tres fallos que la IA había dado por buenos: al abrir una tarjeta se estiraban las de su fila, «Buenas prácticas» nunca se marcaba en el menú y al actualizar la API la web parpadeaba sin confirmar si había funcionado. Los corregimos. |
| Iconos e imágenes | Dibujó en SVG el logo, la ilustración y los iconos. | — |
| Git, GitHub y Vercel | Explicó cada comando y concepto (commit, push, CI/CD, ramas, *pull requests*). | Creé las cuentas, el repositorio y el despliegue en Vercel, e hice todos los commits y pushes, etapa a etapa. |
| Documentación | Redactó este README, generó las capturas y preparó el documento Word. | Revisé la web completa en ordenador y móvil y validé y ajusté los textos. |
| Aprendizaje | Me explicó cada concepto antes de integrarlo y me hizo preguntas de repaso. | Pregunté todo lo que no entendía; algunas respuestas las fallé y las repasamos. |

### Qué he aprendido

- **Git, GitHub y Vercel.** Sé llevar un proyecto con control de versiones de forma progresiva y publicarlo con despliegue automático. He entendido el recorrido completo de un cambio (*push* → aviso de GitHub a Vercel → despliegue) y qué son la integración y el despliegue continuos (CI/CD), las ramas y las *pull requests*: la base del trabajo en DevOps, que es hacia donde quiero orientar mi carrera. *A reforzar:* añadir integración continua real (por ejemplo, una validación automática con GitHub Actions) y trabajar con ramas y *pull requests*.
- **Planificación y usabilidad.** Entiendo por qué una web se organiza de una manera y no de otra, y sé detectar problemas de usabilidad como usuario. *A reforzar:* aplicar esos principios desde el diseño, no solo al revisar.
- **HTML.** Entiendo para qué sirve cada parte de la cabecera del documento, cómo carga el navegador estilos, fuentes y scripts, y la estructura semántica básica de una página. *A reforzar:* los atributos de accesibilidad y la relación entre etiquetas y campos de formulario.
- **CSS.** Entiendo la página como cajas dentro de cajas, el papel de las variables y el enfoque Mobile-First. *A reforzar:* escribir yo mismo la maquetación con Grid, Flexbox y *media queries*.
- **JavaScript.** Entiendo qué partes de la web genera y controla JavaScript y por qué los datos externos se tratan con cuidado. *A reforzar:* escribir la lógica (eventos, filtrado y peticiones a la API). Es mi siguiente objetivo.

### Reflexión

La IA ha escrito la mayor parte del código de este proyecto y no quiero esconderlo. Mi papel ha sido otro: decidir qué construir, cuestionar las propuestas, rechazar un primer diseño que parecía genérico, montar el flujo de trabajo con GitHub y Vercel, y revisar la web como usuario, lo que me permitió encontrar tres fallos que la IA había dado por buenos.

He vivido la llegada de internet, las redes sociales y las apps, y la IA es otra de esas revoluciones: cambia la forma de trabajar más rápido de lo que se actualizan los estudios. En mi trabajo la IA ya está en todas partes, pero no produce sola: son las personas quienes deciden qué se hace, la dirigen, revisan lo que genera y responden de ello. Ese es el punto en el que quiero estar.

Para estar ahí no basta con saber pedir: hay que entender lo suficiente para saber si lo que devuelve es correcto, seguro y lo que de verdad se necesitaba. Este proyecto me ha enseñado que la IA no hace menos necesario entender, sino más, sobre todo en seguridad, que es lo que quiero hacer. Por eso mis siguientes pasos son seguir usando la IA para convertir esta tarea en un proyecto real. Quiero utilizarla para intentar *hackear* la web y encontrar vulnerabilidades en su JavaScript, algo que me obliga a entender el código, las funciones y los conceptos básicos que son el núcleo de la programación, el desarrollo y el diseño. Y lo mismo con la accesibilidad: no sabía que existía ARIA (*Accessible Rich Internet Applications*) ni que las webs que uso a diario se piensan también para quien navega con el teclado o con un lector de pantalla, y quiero seguir aprendiendo a tenerlo en cuenta.

## 7. Créditos

- Datos de vulnerabilidades: [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog).
- Tipografías: [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) e [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans) vía Google Fonts.
- Colores: [Material Design Palette](https://www.materialpalette.com/).
