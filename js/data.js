// ==========================================================================
// CyberHub · Datos del glosario de amenazas
// Separar los datos de la lógica facilita añadir o editar amenazas sin tocar
// el código que las dibuja (main.js).
// ==========================================================================

const AMENAZAS = [
  {
    id: "phishing",
    nombre: "Phishing",
    categoria: "Ingeniería social",
    riesgo: "Alto",
    descripcion: "Correos o webs falsas que imitan a un banco, una tienda o tu empresa para que introduzcas tus credenciales o descargues un archivo malicioso.",
    consejos: [
      "Comprueba el dominio real del remitente, no solo el nombre que aparece.",
      "No pulses enlaces que meten prisa («tu cuenta se bloqueará hoy»): entra tú a la web escribiendo la dirección.",
      "Activa la verificación en dos pasos para que una contraseña robada no baste."
    ]
  },
  {
    id: "smishing",
    nombre: "Smishing y vishing",
    categoria: "Ingeniería social",
    riesgo: "Medio",
    descripcion: "La versión del phishing por SMS (smishing) o por llamada telefónica (vishing), a menudo haciéndose pasar por paquetería, bancos o soporte técnico.",
    consejos: [
      "Ningún banco te pedirá códigos o contraseñas por teléfono o SMS.",
      "Cuelga y llama tú al número oficial que aparece en la web o en tu tarjeta.",
      "Desconfía de enlaces acortados en SMS de entregas que no esperabas."
    ]
  },
  {
    id: "ransomware",
    nombre: "Ransomware",
    categoria: "Malware",
    riesgo: "Alto",
    descripcion: "Malware que cifra tus archivos y pide un rescate para recuperarlos. Muchas bandas además roban los datos y amenazan con publicarlos.",
    consejos: [
      "Mantén copias de seguridad 3-2-1, con al menos una desconectada de la red.",
      "Actualiza el sistema y las aplicaciones: muchos ataques usan vulnerabilidades conocidas.",
      "Si te infectas, desconecta el equipo de la red y avisa al equipo de seguridad."
    ]
  },
  {
    id: "troyano",
    nombre: "Troyano",
    categoria: "Malware",
    riesgo: "Alto",
    descripcion: "Programa que parece legítimo (un crack, un juego, una factura) pero abre una puerta trasera para que el atacante controle el equipo.",
    consejos: [
      "Descarga software solo de tiendas o webs oficiales.",
      "Desconfía de adjuntos ejecutables o documentos que piden «habilitar macros».",
      "Usa una cuenta sin privilegios de administrador para el día a día."
    ]
  },
  {
    id: "spyware",
    nombre: "Spyware y keyloggers",
    categoria: "Malware",
    riesgo: "Medio",
    descripcion: "Software espía que registra lo que escribes, tus capturas de pantalla o tu ubicación y lo envía a un tercero sin que lo sepas.",
    consejos: [
      "Revisa los permisos de las aplicaciones del móvil y retira los que no tengan sentido.",
      "Mantén activado el antivirus o la protección integrada del sistema.",
      "Si el equipo va lento o la batería dura poco sin motivo, analízalo."
    ]
  },
  {
    id: "fuerza-bruta",
    nombre: "Ataque de fuerza bruta",
    categoria: "Contraseñas",
    riesgo: "Medio",
    descripcion: "El atacante prueba automáticamente miles de combinaciones de contraseña hasta acertar. Las contraseñas cortas o comunes caen en segundos.",
    consejos: [
      "Usa frases de contraseña largas (más de 14 caracteres).",
      "Un gestor de contraseñas genera y recuerda contraseñas únicas por ti.",
      "En tus servicios, limita los intentos de inicio de sesión fallidos."
    ]
  },
  {
    id: "credential-stuffing",
    nombre: "Credential stuffing",
    categoria: "Contraseñas",
    riesgo: "Alto",
    descripcion: "Se reutilizan usuarios y contraseñas filtrados en otras webs para entrar en tus cuentas, aprovechando que mucha gente repite la misma contraseña.",
    consejos: [
      "No reutilices contraseñas: una por servicio.",
      "Activa la verificación en dos pasos en el correo y la banca primero.",
      "Comprueba si tu correo aparece en filtraciones conocidas y cambia esas contraseñas."
    ]
  },
  {
    id: "mitm",
    nombre: "Man-in-the-Middle (MITM)",
    categoria: "Red",
    riesgo: "Alto",
    descripcion: "El atacante se coloca entre tu dispositivo y el servidor para leer o modificar el tráfico, por ejemplo en una red wifi comprometida.",
    consejos: [
      "Fíjate en que las webs usen HTTPS y no ignores los avisos de certificado.",
      "En redes públicas, usa una VPN de confianza.",
      "Desactiva la conexión automática a redes wifi abiertas."
    ]
  },
  {
    id: "evil-twin",
    nombre: "Wifi falsa (Evil Twin)",
    categoria: "Red",
    riesgo: "Medio",
    descripcion: "Un punto de acceso con el mismo nombre que la wifi de un hotel o una cafetería, creado para capturar el tráfico de quien se conecte.",
    consejos: [
      "Pregunta al personal el nombre exacto de la red.",
      "Si la red pide datos personales o contraseñas para «registrarte», desconfía.",
      "Usa los datos móviles para operaciones sensibles."
    ]
  },
  {
    id: "ddos",
    nombre: "Denegación de servicio (DDoS)",
    categoria: "Red",
    riesgo: "Medio",
    descripcion: "Miles de dispositivos infectados envían tráfico a la vez contra un servicio hasta saturarlo y dejarlo inaccesible.",
    consejos: [
      "En servicios propios, usa una CDN o un proveedor con protección anti-DDoS.",
      "Cambia la contraseña por defecto de router y cámaras IP: así no formarán parte de una botnet.",
      "Ten preparado un plan de respuesta y contactos del proveedor."
    ]
  },
  {
    id: "sqli",
    nombre: "Inyección SQL",
    categoria: "Web",
    riesgo: "Alto",
    descripcion: "Se introduce código SQL en un formulario o URL mal protegidos para leer, modificar o borrar la base de datos de la aplicación.",
    consejos: [
      "Usa consultas preparadas (parametrizadas), nunca concatenes texto del usuario.",
      "Aplica el principio de mínimo privilegio a la cuenta de la base de datos.",
      "Valida y limita los datos de entrada en el servidor."
    ]
  },
  {
    id: "xss",
    nombre: "Cross-Site Scripting (XSS)",
    categoria: "Web",
    riesgo: "Medio",
    descripcion: "Se inyecta JavaScript malicioso en una web para que se ejecute en el navegador de otros usuarios y robe sus sesiones o datos.",
    consejos: [
      "Muestra el texto del usuario con textContent, no con innerHTML.",
      "Escapa la salida y aplica una política de seguridad de contenido (CSP).",
      "Marca las cookies de sesión como HttpOnly y Secure."
    ]
  }
];
