// ==========================================================================
// CyberHub · Lógica principal (JavaScript Vanilla, sin librerías)
//  1. Preferencias de vista: modo oscuro y tamaño de texto
//  2. Menú colapsable (móvil) e indicador de sección activa
//  3. Glosario: pintar tarjetas, buscador y filtros en tiempo real
//  4. Formulario: validación en tiempo real y envío simulado
// El script se carga con "defer", así que el DOM ya existe cuando se ejecuta.
// ==========================================================================

// Pequeña ayuda para guardar preferencias sin romper la web si el navegador
// bloquea localStorage (modo privado, cookies desactivadas...).
const almacen = {
  leer(clave) {
    try { return localStorage.getItem(clave); } catch { return null; }
  },
  guardar(clave, valor) {
    try { localStorage.setItem(clave, valor); } catch { /* sin almacenamiento: no pasa nada */ }
  }
};

// --------------------------------------------------------------------------
// 1. PREFERENCIAS DE VISTA
// --------------------------------------------------------------------------
const raiz = document.documentElement;
const botonTema = document.getElementById("theme-toggle");

function aplicarTema(tema) {
  const oscuro = tema === "dark";
  raiz.dataset.theme = tema;
  botonTema.setAttribute("aria-label", oscuro ? "Activar el modo claro" : "Activar el modo oscuro");
}

// Tema inicial: el guardado o, si no hay, el oscuro (diseño "Terminal")
aplicarTema(almacen.leer("cyberhub-tema") || "dark");

botonTema.addEventListener("click", () => {
  const nuevo = raiz.dataset.theme === "dark" ? "light" : "dark";
  aplicarTema(nuevo);
  almacen.guardar("cyberhub-tema", nuevo);
});

// Tamaño de texto: cambia la variable CSS --font-scale (todo está en rem)
const ESCALAS = [0.875, 1, 1.125, 1.25, 1.375];
let indiceEscala = Number(almacen.leer("cyberhub-escala") ?? 1);
const botonMenos = document.getElementById("font-down");
const botonMas = document.getElementById("font-up");

function aplicarEscala() {
  raiz.style.setProperty("--font-scale", ESCALAS[indiceEscala]);
  botonMenos.disabled = indiceEscala === 0;
  botonMas.disabled = indiceEscala === ESCALAS.length - 1;
  almacen.guardar("cyberhub-escala", indiceEscala);
}

botonMenos.addEventListener("click", () => { indiceEscala--; aplicarEscala(); });
botonMas.addEventListener("click", () => { indiceEscala++; aplicarEscala(); });
aplicarEscala();

// --------------------------------------------------------------------------
// 2. MENÚ COLAPSABLE E INDICADOR DE SECCIÓN ACTIVA
// --------------------------------------------------------------------------
const botonMenu = document.getElementById("nav-toggle");
const menu = document.getElementById("menu-principal");
const enlacesMenu = document.querySelectorAll(".nav-link");

function abrirCerrarMenu(abrir) {
  menu.classList.toggle("is-open", abrir);
  botonMenu.setAttribute("aria-expanded", String(abrir));
  botonMenu.setAttribute("aria-label", abrir ? "Cerrar el menú" : "Abrir el menú");
}

botonMenu.addEventListener("click", () => {
  abrirCerrarMenu(!menu.classList.contains("is-open"));
});

// Marca en el menú la sección que se está viendo
function marcarActivo(id) {
  enlacesMenu.forEach((enlace) => {
    const activo = enlace.getAttribute("href") === `#${id}`;
    enlace.classList.toggle("is-active", activo);
    if (activo) {
      enlace.setAttribute("aria-current", "location");
    } else {
      enlace.removeAttribute("aria-current");
    }
  });
}

// En escritorio "Buenas prácticas" y "Reportar" comparten fila, así que las dos
// están a la vista a la vez. Por eso se recuerda la sección elegida con un clic
// y, si no hay ninguna, se marca la primera visible en el orden de la página.
const secciones = [...document.querySelectorAll("main .section")];
const visibles = new Set();
let seccionElegida = null;

function actualizarActivo() {
  if (seccionElegida && visibles.has(seccionElegida)) {
    marcarActivo(seccionElegida);
    return;
  }
  const primera = secciones.find((seccion) => visibles.has(seccion.id));
  if (primera) marcarActivo(primera.id);
}

// Al elegir una sección: se marca al momento y, en móvil, el menú se colapsa
enlacesMenu.forEach((enlace) => {
  enlace.addEventListener("click", () => {
    seccionElegida = enlace.getAttribute("href").slice(1);
    marcarActivo(seccionElegida);
    abrirCerrarMenu(false);
  });
});

// IntersectionObserver avisa cuando una sección entra o sale de la franja central de la pantalla
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      visibles.add(entrada.target.id);
    } else {
      visibles.delete(entrada.target.id);
    }
  });
  actualizarActivo();
}, { rootMargin: "-40% 0px -55% 0px" });

secciones.forEach((seccion) => observador.observe(seccion));

// --------------------------------------------------------------------------
// 3. GLOSARIO: TARJETAS, BUSCADOR Y FILTROS
// --------------------------------------------------------------------------
const lista = document.getElementById("lista-amenazas");
const buscador = document.getElementById("buscador");
const botonesFiltro = document.querySelectorAll("#filtros .chip");
const contador = document.getElementById("contador");
const sinResultados = document.getElementById("sin-resultados");
const botonTodas = document.getElementById("toggle-todas");

let categoriaActiva = "todas";

// Quita tildes y pasa a minúsculas: "Contraseña" y "contrasena" coinciden
const normalizar = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Crea un elemento con clase y texto (textContent evita inyectar HTML)
function crear(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

function crearTarjeta(amenaza) {
  const tarjeta = crear("article", "card");
  tarjeta.dataset.ruta = `~/amenazas/${amenaza.id}`; // título de la "ventana" (CSS)

  const etiquetas = crear("div", "card__tags");
  etiquetas.append(
    crear("span", "badge badge--cat", amenaza.categoria),
    crear("span", `badge ${amenaza.riesgo === "Alto" ? "badge--high" : "badge--medium"}`, `Riesgo ${amenaza.riesgo.toLowerCase()}`)
  );

  const titulo = crear("h3", "", amenaza.nombre);
  const texto = crear("p", "card__text", amenaza.descripcion);

  // Panel colapsable con los consejos
  const idPanel = `consejos-${amenaza.id}`;
  const boton = crear("button", "btn btn--text card__toggle", "Cómo protegerte");
  boton.type = "button";
  boton.setAttribute("aria-expanded", "false");
  boton.setAttribute("aria-controls", idPanel);

  const panel = crear("div", "card__body");
  panel.id = idPanel;
  panel.hidden = true;
  const consejos = crear("ul");
  amenaza.consejos.forEach((consejo) => consejos.append(crear("li", "", consejo)));
  panel.append(consejos);

  tarjeta.append(etiquetas, titulo, texto, boton, panel);
  return tarjeta;
}

function pintarAmenazas() {
  const termino = normalizar(buscador.value.trim());

  // Filtro: filter() recorre AMENAZAS y se queda solo con las que devuelven true
  const filtradas = AMENAZAS.filter((amenaza) => {
    // 1. ¿Coincide la categoría? ("todas" deja pasar cualquiera)
    const coincideCategoria = categoriaActiva === "todas" || amenaza.categoria === categoriaActiva;

    // 2. Texto donde buscar: nombre + descripción + categoría, sin tildes ni mayúsculas
    const textoCompleto = normalizar(`${amenaza.nombre} ${amenaza.descripcion} ${amenaza.categoria}`);

    // 3. Se muestra solo si cumple la categoría Y contiene lo que se ha escrito
    return coincideCategoria && textoCompleto.includes(termino);
  });

  lista.replaceChildren(...filtradas.map(crearTarjeta));
  contador.textContent = `Mostrando ${filtradas.length} de ${AMENAZAS.length} amenazas`;
  sinResultados.hidden = filtradas.length > 0;
  botonTodas.hidden = filtradas.length === 0;
  botonTodas.textContent = "Expandir todas";
  botonTodas.setAttribute("aria-pressed", "false");
}

// Buscar mientras se escribe
buscador.addEventListener("input", pintarAmenazas);

// Filtros por categoría
botonesFiltro.forEach((botonFiltro) => {
  botonFiltro.addEventListener("click", () => {
    categoriaActiva = botonFiltro.dataset.categoria;
    botonesFiltro.forEach((b) => {
      const seleccionado = b === botonFiltro;
      b.classList.toggle("is-selected", seleccionado);
      b.setAttribute("aria-pressed", String(seleccionado));
    });
    pintarAmenazas();
  });
});

document.getElementById("limpiar-busqueda").addEventListener("click", () => {
  buscador.value = "";
  botonesFiltro[0].click();
  buscador.focus();
});

// Colapsar / desplegar una tarjeta (delegación de eventos en la lista)
function alternarPanel(boton, abrir) {
  const panel = document.getElementById(boton.getAttribute("aria-controls"));
  boton.setAttribute("aria-expanded", String(abrir));
  panel.hidden = !abrir;
}

lista.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".card__toggle");
  if (!boton) return;
  alternarPanel(boton, boton.getAttribute("aria-expanded") !== "true");
});

// Expandir / colapsar todas a la vez
botonTodas.addEventListener("click", () => {
  const abrir = botonTodas.getAttribute("aria-pressed") !== "true";
  lista.querySelectorAll(".card__toggle").forEach((boton) => alternarPanel(boton, abrir));
  botonTodas.setAttribute("aria-pressed", String(abrir));
  botonTodas.textContent = abrir ? "Colapsar todas" : "Expandir todas";
});

document.getElementById("stat-amenazas").textContent = AMENAZAS.length;
pintarAmenazas();

// --------------------------------------------------------------------------
// 4. FORMULARIO: VALIDACIÓN EN TIEMPO REAL Y ENVÍO SIMULADO
// --------------------------------------------------------------------------
const formulario = document.getElementById("form-incidente");
const botonEnviar = document.getElementById("btn-enviar");
const campos = formulario.querySelectorAll("input, select, textarea");
const descripcion = document.getElementById("descripcion");
const contadorDescripcion = document.getElementById("descripcion-contador");
const avisoOk = document.getElementById("form-ok");
const bloqueReportes = document.getElementById("reportes");
const listaReportes = document.getElementById("lista-reportes");
const campoFecha = document.getElementById("fecha");

// No se puede reportar un incidente con fecha futura
const hoy = new Date();
campoFecha.max = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

// Mensajes propios en castellano a partir de la validación nativa (validity)
function mensajeError(campo) {
  const v = campo.validity;
  if (v.valid) return "";
  if (v.valueMissing) {
    if (campo.type === "checkbox") return "Debes confirmar la información para continuar.";
    if (campo.tagName === "SELECT") return "Elige un tipo de incidente.";
    return "Este campo es obligatorio.";
  }
  if (v.typeMismatch) return "Escribe un correo válido, por ejemplo nombre@ejemplo.com.";
  if (v.tooShort) return `Escribe al menos ${campo.minLength} caracteres (llevas ${campo.value.length}).`;
  if (v.rangeOverflow) return "La fecha no puede ser posterior a hoy.";
  return campo.validationMessage;
}

function validarCampo(campo) {
  campo.classList.add("is-touched");
  const error = document.getElementById(`${campo.id}-error`);
  if (error) error.textContent = mensajeError(campo);
  campo.setAttribute("aria-invalid", String(!campo.validity.valid));
}

// El botón de enviar solo se habilita cuando todo el formulario es válido
function actualizarBoton() {
  botonEnviar.disabled = !formulario.checkValidity();
}

campos.forEach((campo) => {
  const evento = campo.tagName === "SELECT" || campo.type === "checkbox" || campo.type === "date" ? "change" : "input";
  campo.addEventListener(evento, () => {
    validarCampo(campo);
    actualizarBoton();
  });
  campo.addEventListener("blur", () => validarCampo(campo));
});

descripcion.addEventListener("input", () => {
  contadorDescripcion.textContent = `${descripcion.value.length} / 500 caracteres (mínimo 20)`;
});

let numeroReporte = 0;
const TIPOS = {
  phishing: "Phishing o correo sospechoso",
  malware: "Malware o ransomware",
  cuenta: "Acceso no autorizado a una cuenta",
  fuga: "Fuga o robo de datos",
  otro: "Otro"
};

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // no recargar la página
  if (!formulario.checkValidity()) {
    campos.forEach(validarCampo);
    return;
  }

  const datos = new FormData(formulario);
  numeroReporte++;
  const codigo = `INC-${hoy.getFullYear()}-${String(numeroReporte).padStart(4, "0")}`;
  const nombre = datos.get("nombre").trim();

  avisoOk.textContent = `Gracias, ${nombre}. Hemos registrado tu reporte con el código ${codigo}. Guárdalo para hacer seguimiento.`;
  avisoOk.hidden = false;

  // Añadir el reporte a la lista de la sesión
  const item = crear("li", "reports__item");
  item.append(
    crear("strong", "", codigo),
    crear("span", "", TIPOS[datos.get("tipo")]),
    crear("span", "", new Date(`${datos.get("fecha")}T00:00:00`).toLocaleDateString("es-ES"))
  );
  listaReportes.prepend(item);
  bloqueReportes.hidden = false;

  formulario.reset();
});

// Al limpiar, quitar los estados de validación
formulario.addEventListener("reset", () => {
  setTimeout(() => {
    campos.forEach((campo) => {
      campo.classList.remove("is-touched");
      campo.removeAttribute("aria-invalid");
    });
    formulario.querySelectorAll(".field__error").forEach((e) => { e.textContent = ""; });
    contadorDescripcion.textContent = "0 / 500 caracteres (mínimo 20)";
    actualizarBoton();
  });
});

document.getElementById("anio").textContent = hoy.getFullYear();
