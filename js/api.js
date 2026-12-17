// ==========================================================================
// CyberHub · Consumo de API externa: catálogo CISA KEV
// Known Exploited Vulnerabilities: vulnerabilidades con explotación activa
// confirmada. CISA publica el catálogo en JSON (público, sin clave) y lo
// replica en GitHub, que permite peticiones desde el navegador (CORS).
// ==========================================================================

const KEV_URL = "https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json";
const TIEMPO_MAXIMO = 10000; // ms antes de cancelar la petición

// Para probar el estado de error: añade ?simularError a la URL de la web
const URL_PETICION = new URLSearchParams(location.search).has("simularError")
  ? "https://raw.githubusercontent.com/cisagov/kev-data/main/no-existe.json"
  : KEV_URL;

const zonaEstado = document.getElementById("kev-estado");
const listaKev = document.getElementById("kev-lista");
const metaKev = document.getElementById("kev-meta");
const selectorCantidad = document.getElementById("kev-cantidad");
const botonActualizar = document.getElementById("kev-actualizar");
const estadisticaKev = document.getElementById("stat-kev");

let catalogo = null; // guardamos la respuesta para no repetir la petición

const formatoFecha = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", year: "numeric" });
const fecha = (iso) => formatoFecha.format(new Date(`${iso}T00:00:00`));

function crearElemento(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto) el.textContent = texto; // textContent: los datos externos nunca se interpretan como HTML
  return el;
}

// ---- Estados de la interfaz ----------------------------------------------
const formatoHora = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
let horaDatos = null; // hora de la última carga correcta

function mostrarCargando() {
  zonaEstado.className = "status status--loading";
  const texto = catalogo ? "Actualizando datos desde CISA…" : "Cargando vulnerabilidades desde CISA…";
  zonaEstado.replaceChildren(crearElemento("span", "spinner"), crearElemento("span", "", texto));
  botonActualizar.textContent = "actualizando…";

  // Al actualizar se mantienen las tarjetas actuales (sin parpadeo);
  // las tarjetas "esqueleto" solo se muestran en la primera carga
  if (catalogo) return;
  metaKev.textContent = "";
  const esqueletos = Array.from({ length: 3 }, () => {
    const tarjeta = crearElemento("div", "card card--skeleton");
    tarjeta.dataset.ruta = "~/kev/cargando…";
    tarjeta.setAttribute("aria-hidden", "true");
    return tarjeta;
  });
  listaKev.replaceChildren(...esqueletos);
}

function mostrarError(mensaje) {
  zonaEstado.className = "status status--error";
  // Si ya había datos, se conservan y se indica de cuándo son
  const aviso = catalogo
    ? `No se han podido actualizar los datos. ${mensaje} Se muestran los de las ${horaDatos}.`
    : `No se han podido cargar las vulnerabilidades. ${mensaje}`;
  const texto = crearElemento("p", "", aviso);
  const reintentar = crearElemento("button", "btn btn--ghost", "Reintentar");
  reintentar.type = "button";
  reintentar.addEventListener("click", () => cargarVulnerabilidades(true));
  zonaEstado.replaceChildren(texto, reintentar);
  if (!catalogo) {
    listaKev.replaceChildren();
    estadisticaKev.textContent = "—";
  }
}

// Confirmación visible de que la petición ha ido bien
function mostrarExito(esActualizacion) {
  zonaEstado.className = "status status--ok";
  const accion = esActualizacion ? "Datos actualizados" : "Datos cargados";
  zonaEstado.replaceChildren(crearElemento("span", "", `✓ ${accion} a las ${horaDatos}: ${catalogo.count.toLocaleString("es-ES")} vulnerabilidades en el catálogo.`));
}

// ---- Pintar los resultados ------------------------------------------------
function crearTarjetaKev(vuln) {
  const tarjeta = crearElemento("article", "card kev-card");
  tarjeta.dataset.ruta = `~/kev/${vuln.cveID.toLowerCase()}`;

  const etiquetas = crearElemento("div", "card__tags");
  etiquetas.append(crearElemento("span", "kev-card__id", vuln.cveID));
  if (vuln.knownRansomwareCampaignUse === "Known") {
    etiquetas.append(crearElemento("span", "badge badge--high", "Usada en ransomware"));
  }

  const producto = crearElemento("p", "kev-card__product", `${vuln.vendorProject} · ${vuln.product}`);
  const titulo = crearElemento("h3", "", vuln.vulnerabilityName);

  const fechas = crearElemento("p", "kev-card__dates");
  fechas.append(
    crearElemento("span", "", `Añadida: ${fecha(vuln.dateAdded)}`),
    crearElemento("span", "", `Parchear antes de: ${fecha(vuln.dueDate)}`)
  );

  const enlace = crearElemento("a", "", "Ver detalles en NVD ↗");
  enlace.href = `https://nvd.nist.gov/vuln/detail/${encodeURIComponent(vuln.cveID)}`;
  enlace.target = "_blank";
  enlace.rel = "noopener";
  enlace.setAttribute("aria-label", `Ver detalles de ${vuln.cveID} en NVD (se abre en otra pestaña)`);

  tarjeta.append(etiquetas, producto, titulo, fechas, enlace);
  return tarjeta;
}

function pintarVulnerabilidades() {
  const cantidad = Number(selectorCantidad.value);
  const recientes = [...catalogo.vulnerabilities]
    .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
    .slice(0, cantidad);

  listaKev.replaceChildren(...recientes.map(crearTarjetaKev));
  metaKev.textContent = `Catálogo versión ${catalogo.catalogVersion} · ${catalogo.count.toLocaleString("es-ES")} vulnerabilidades en total · mostrando las ${recientes.length} más recientes`;
  estadisticaKev.textContent = catalogo.count.toLocaleString("es-ES");
}

// ---- Petición asíncrona con async/await y try...catch --------------------
async function cargarVulnerabilidades(forzar = false) {
  if (catalogo && !forzar) {
    pintarVulnerabilidades();
    return;
  }

  mostrarCargando();
  botonActualizar.disabled = true;

  // AbortController: cancela la petición si tarda demasiado
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), TIEMPO_MAXIMO);

  try {
    const respuesta = await fetch(URL_PETICION, { signal: controlador.signal, cache: "no-cache" });

    // fetch solo falla con errores de red: los códigos 404 o 500 hay que comprobarlos
    if (!respuesta.ok) {
      throw new Error(`El servidor respondió con el código ${respuesta.status}.`);
    }

    const datos = await respuesta.json();
    if (!Array.isArray(datos.vulnerabilities)) {
      throw new Error("La respuesta no tiene el formato esperado.");
    }

    const esActualizacion = catalogo !== null;
    catalogo = datos;
    horaDatos = formatoHora.format(new Date());
    pintarVulnerabilidades();
    mostrarExito(esActualizacion);
  } catch (error) {
    console.error("Error al consultar CISA KEV:", error);
    const mensaje = error.name === "AbortError"
      ? "La petición ha tardado demasiado. Comprueba tu conexión."
      : error instanceof TypeError
        ? "Parece que no hay conexión a internet."
        : error.message;
    mostrarError(mensaje);
  } finally {
    clearTimeout(temporizador);
    botonActualizar.disabled = false;
    botonActualizar.textContent = "Actualizar datos";
  }
}

selectorCantidad.addEventListener("change", () => {
  if (catalogo) pintarVulnerabilidades();
});

botonActualizar.addEventListener("click", () => cargarVulnerabilidades(true));

cargarVulnerabilidades();
