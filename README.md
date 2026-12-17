# CyberHub 🛡️

Aplicación web interactiva de ciberseguridad: glosario de amenazas con buscador, vulnerabilidades explotadas en tiempo real (catálogo CISA KEV) y formulario para reportar incidentes.

Proyecto End Term del módulo **M04 · Lenguajes de marcas y sistemas de gestión de información** (ASIR, La Salle FP Online), desarrollado con **HTML5, CSS3 y JavaScript Vanilla**, sin librerías ni frameworks.

## 1. Planificación

| Requisito | Respuesta |
|---|---|
| **Temática** | Ciberseguridad divulgativa: glosario de amenazas, vulnerabilidades explotadas en tiempo real y reporte de incidentes. |
| **Objetivo** | Que el usuario pueda **buscar y filtrar** amenazas y ver cómo protegerse, **consultar en tiempo real** las últimas vulnerabilidades explotadas, **reportar un incidente** con un formulario validado y **adaptar la vista** (modo oscuro y tamaño de texto). |
| **Target** | Usuarios no técnicos y pequeñas empresas (estudiantes, teletrabajadores, familias, personal de oficina) que quieren protegerse, y técnicos IT que revisan qué vulnerabilidades hay que parchear primero. |
| **Alcance** | Nacional: contenido en castellano pensado para España. Los datos de la API son globales. |
| **Nombre del sitio** | CyberHub |
| **Logo del sitio** | [`assets/logo.svg`](assets/logo.svg): escudo verde con una cerradura. |
| **Paleta de colores** | Estilo **"Terminal"**, oscuro por defecto, con tema claro opcional. Colores de [Material Design](https://www.materialpalette.com/green/cyan): primario **Green A400** `#00E676` (hover Green A700 `#00C853`) y acento **Cyan 300** `#4DD0E1`. Neutros de consola: fondo `#0D1117`, superficie `#161B22`, texto `#E6EDF3`, texto secundario `#9DA7B3`, divisor `#30363D`. Estados: error `#FF7B72`, aviso `#E3B341`, éxito `#56D364`. |
| **Nombre y URL API externa** | **CISA Known Exploited Vulnerabilities (KEV) Catalog**. Endpoint: `https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json` (repositorio oficial de CISA en GitHub; pública, sin clave y con CORS). |
| **Tipografía principal** | **JetBrains Mono** 700 (monoespaciada, estética de terminal). H1: 28px en móvil y 36px en escritorio, H2: 22px, H3: 18px. |
| **Tipografía secundaria** | **Inter** 400/600, párrafo 16px (1rem), interlineado 1.6, para que el texto largo se lea con comodidad. |
| **Repositorio GitHub** | https://github.com/Thrallox/cyberhub |
| **Despliegue Vercel** | *Pendiente (tarea 5)* |

## 2. Bocetos

Diseño previo de la arquitectura de la web, primero para móvil (Mobile-First) y después para escritorio.

### Móvil
![Boceto móvil](assets/boceto-mobile.jpg)

### Escritorio
![Boceto escritorio](assets/boceto-escritorio.jpg)

## 3. Estructura del proyecto

```
/
├── index.html          Documento HTML principal
├── README.md           Documentación del proyecto
├── css/
│   └── styles.css      Hoja de estilos externa
├── js/
│   └── main.js         Lógica principal
└── assets/
    ├── logo.svg        Logotipo y favicon
    ├── boceto-mobile.jpg
    └── boceto-escritorio.jpg
```
