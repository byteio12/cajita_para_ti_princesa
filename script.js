const regalo = document.getElementById("regalo");
const svg = regalo.querySelector(".escenario");
const fotos = document.getElementById("fotos");
const visor = document.getElementById("visor");
const visorMarco = document.getElementById("visorMarco");
const visorImg = document.getElementById("visorImg");
const visorTexto = document.getElementById("visorTexto");
const visorActa = document.getElementById("visorActa");
const visorTarjeta = document.getElementById("visorTarjeta");
const tarjetaTitulo = document.getElementById("tarjetaTitulo");
const tarjetaTexto = document.getElementById("tarjetaTexto");
const aviso = document.getElementById("aviso");
const relato = document.getElementById("relato");
const relatoTexto = document.getElementById("relatoTexto");

let abierto = false;
let ocupado = false;
let activo = visorMarco; // lo que se está mostrando en el visor (foto o tarjeta)

/* =========================================================
   TUS FOTOS
   Cada foto tiene el archivo (src) y el texto (texto) que va
   en el espacio blanco de abajo. Los archivos van en la misma
   carpeta que index.html. Si un archivo no existe, esa foto
   simplemente no aparece.
   ========================================================= */
const FOTOS = [
  { src: "mapa-estelar.svg", texto: "La noche, en donde las estrellas me tuvieron envidia" },
  { src: "IMG1.jpg", texto: "En los mismos XV de Abigail, solo que después de bailar" },
  { src: "IMG2.jpg", texto: "Antes de comer en los XV de Abigail JSJSJSJSJS" },
  { src: "IMG3.jpg", texto: "Esta fue un foto despues de que te haya prestado mi telefeno para que te tomaras fotos JSJSJSJSJS" },
  { src: "IMG4.jpg", texto: "Una foto, donde esta el mejor regalo de navidad (y de la vida) que pude haber recibido." },
];

/* =========================================================
   TUS TARJETAS
   Cada tarjeta se pone encima de una foto (nunca encima de
   todas). Escribe el titulo y el texto. Con \n haces un salto
   de línea. Si agregas más tarjetas, salen más.
   ========================================================= */
const TARJETAS = [
  {
    titulo: "Felices 4 meses de noviecitos mi niñaaaaaaa!!!! 🎉💕💕",
    texto: 'Pues mi niña, gracias por todos esos detalles que me has dado, por todos esos días en los que me he sentido solo o esos que son malos que los conviertes en días hermososo con el amor tan inmenso que me das, me siento muy orgulloso de ti, de cada logro y de poder decirle a todos que tú eres mi novia porque se que eres una gran persona y que nadie puede y podrá contradecir lo que yo digo. \nQuiero que sepas que te amo no por lo físico o por lo que quieras aparentar, te amo bastante por como eres tú, algo que tanto me enamora de ti. Tal vez, hayan momentos en donde no podramos entendernos o pasar malos ratos, pero quiero que quisieras saber que no me iré por una discusión o por que se nos pongan tortuosos los caminos, yo quiero que sea el primer hombre de tu vida que te vaya a demostrar por primera y última vez un amor eterno como el mio. \n Y muchas veces, te he dicho, has sido mi mejor amiga, mi compañera de vida, mi mejor novia y la mejor mujer que pude haber conocido. \nAmo que me demuestres tu amor, amo a que me ames JSJSJSJJS, amo que seas atenta conmigo, amo que te preocupes por mi, amo tus detalles, amo todo de ti y que nunca me dejes de recordar cada dia que me amas. \nMe costara miles de vidas poder agradecerte todo lo que has hecho por mi. Y ten por segura, que yo no me iré de tu lado, no mirare a otra, yo no te dejare y mucho menos te engañare, porque contigo, tienes todo lo que que quiero, (y no es por ser y sonar egoísta), pero te quiero para toda la vida y para toda la eternidad.' ,
  },
  {
    titulo: "¿Por qué me enamoré de ti?",
    texto: 'Bueno, algo que queria decirte en la otra tarjeta (pero no pude porque no iba a combinar bien JSJSJSJSJ). \nEs... Porque me enamoré de ti? \nEsa es una muy buena pregunta, y te la respondere \nMuchas veces me la hago y creo que tu también me la has preguntado JSJSJSJJS. En esta cartita, intentare decirte todo lo que siento por ti (porque, lo que te dire, no llegará a lo que realmente siento por ti). \nEn varias ocasiones, te he dicho "te amo", pero no es tan simple ese "te amo", es mucho, porque es una alegria que siento al hablarte, esa emocion de saber que te tengo a ti conmigo, dandome paz y un amor inmenso, y amandome mas que a nadie. Y eso me da una paz que no imaginas. \nTu me haces creer que todo esta bien (no es queja, okey? JSJSJS), mis problemas se esfuman cuando estas tu, todo es perfecto, tan irreal que me hace apreciarlo y apreciarte mas, y pensar en que hice para merecer a una persona asi como tu. \nCada cosa nueva de ti que descubro me hace enamorarme cada vez más de ti, cada cosa me hace mirarte con los ojos más iluminados y pienso como puedo hablarte tanto sin cansarme (aunque, pensandolo bien, nunca me cansaría). \nAunque pienses que me lo merezco, yo no te he dado ni 1/4 de cosas que de todo lo que me has dado tu (y lo que planeo darte).' ,
  },
];

// Revisa cuáles archivos existen de verdad
FOTOS.forEach((f) => {
  const img = new Image();
  img.onload = () => (f.listo = true);
  img.onerror = () => (f.listo = false);
  img.src = f.src;
});

/* ---------- Caja: zoom para casi llenar la pantalla ---------- */
function calcularZoom() {
  const unidad = svg.getBoundingClientRect().width / 600; // px por unidad del dibujo
  const cajaAncho = 508 * unidad;
  const cajaAlto = 308 * unidad;

  const zoom = Math.min(
    (window.innerWidth * 0.9) / cajaAncho,
    (window.innerHeight * 0.88) / cajaAlto
  );

  // Corre la caja un poquito a la izquierda para que se asome la tapa a la derecha
  const corrimientoPx = window.innerWidth * 0.03;
  const cx = 300 + corrimientoPx / (unidad * zoom);

  regalo.style.setProperty("--zoom", zoom.toFixed(3));
  regalo.style.setProperty("--cx", cx.toFixed(1) + "px");
}

/* ---------- Fotos tipo cámara instantánea ---------- */
const CANTIDAD_FOTOS = 5; // total en la caja (las que faltan se rellenan con fotos de color)

function azar(min, max) {
  return min + Math.random() * (max - min);
}

function mezclar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

function escapar(texto) {
  return texto.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// Elige posiciones al azar dentro del piso de la caja, evitando que se encimen demasiado
function posicionesAlAzar(n) {
  const xMin = 126, xMax = 474, yMin = 134, yMax = 266;
  let separacion = 100;
  const puntos = [];

  while (puntos.length < n) {
    let puesto = false;
    for (let intento = 0; intento < 60 && !puesto; intento++) {
      const p = { x: azar(xMin, xMax), y: azar(yMin, yMax) };
      if (puntos.every((q) => Math.hypot(p.x - q.x, p.y - q.y) >= separacion)) {
        puntos.push(p);
        puesto = true;
      }
    }
    if (!puesto) separacion -= 8; // si no cabe, permite que se encimen un poco
  }
  return puntos;
}

function dibujoFoto(item, i) {
  const contenido = item.src
    ? `<image href="${item.src}" x="-43" y="-54" width="86" height="86" preserveAspectRatio="xMidYMid slice"/>`
    : `<rect x="-43" y="-54" width="86" height="86" fill="url(#foto${i % 4})"/>
       <circle cx="20" cy="-32" r="8" fill="#fff" fill-opacity=".65"/>
       <path d="M-43 32 V8 Q-20 -10 0 6 T43 -2 V32 Z" fill="#000" fill-opacity=".16"/>`;

  // Espacio blanco de abajo: con texto si hay, o una rayita si está vacío
  const texto = item.texto || "";
  const pie = texto
    ? `<text x="0" y="50" text-anchor="middle" font-family="Bradley Hand, Segoe Print, Comic Sans MS, cursive"
             font-size="${Math.min(9, 168 / texto.length).toFixed(1)}" fill="#5a4d40">${escapar(texto)}</text>`
    : `<path d="M-28 47 h38" stroke="#b9ad9c" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`;

  return `
    <rect x="-50" y="-61" width="100" height="122" rx="2" fill="#fffdf8" filter="url(#sombraFoto)"/>
    ${contenido}
    <rect x="-43" y="-54" width="86" height="86" fill="none" stroke="#000" stroke-opacity=".12"/>
    ${pie}`;
}

function dibujoTarjeta(t) {
  const titulo = t.titulo || "";
  const fs = Math.min(10, 144 / Math.max(titulo.length, 1)).toFixed(1);
  return `
    <rect x="-42" y="-29" width="84" height="58" rx="2" fill="#fff6ea" filter="url(#sombraFoto)"/>
    <rect x="-38" y="-25" width="76" height="50" fill="none" stroke="#e2a3b2" stroke-width=".8" stroke-dasharray="2 2"/>
    <path transform="translate(0 -9) scale(.9)" fill="#E26384"
          d="M0 7 C-14 -2 -9 -14 -3.5 -11 C-1.5 -10 0 -8 0 -8 C0 -8 1.5 -10 3.5 -11 C9 -14 14 -2 0 7 Z"/>
    <text x="0" y="16" text-anchor="middle" font-family="Bradley Hand, Segoe Print, Comic Sans MS, cursive"
          font-size="${fs}" fill="#8a5a67">${escapar(titulo)}</text>`;
}

function generarFotos() {
  const reales = FOTOS.filter((f) => f.listo);
  const total = Math.max(CANTIDAD_FOTOS, reales.length);
  const rellenos = Array.from({ length: total - reales.length }, () => ({}));
  const lista = mezclar([...reales, ...rellenos]);
  const lugares = posicionesAlAzar(lista.length);
  const giros = lista.map(() => azar(-14, 14));

  const polaroids = lista
    .map((item, i) => {
      const p = lugares[i];
      const esReal = Boolean(item.src);
      const clase = esReal ? "polaroid portada" : "polaroid";
      const indice = esReal ? ` data-indice="${FOTOS.indexOf(item)}"` : "";
      return `<g class="${clase}"${indice} data-giro="${giros[i].toFixed(1)}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${giros[i].toFixed(1)})">${dibujoFoto(item, i)}</g>`;
    })
    .join("");

  // Las tarjetas van encima de algunas fotos (nunca de todas)
  const cantidad = Math.min(TARJETAS.length, lista.length - 1);
  const elegidas = mezclar(lista.map((_, i) => i)).slice(0, cantidad);
  const tarjetas = elegidas
    .map((idxFoto, k) => {
      const p = lugares[idxFoto];
      const x = p.x + azar(-14, 14);
      const y = p.y + azar(14, 30);
      const giro = (giros[idxFoto] > 0 ? -1 : 1) * azar(6, 16);
      return `<g class="tarjeta" data-indice="${k}" data-giro="${giro.toFixed(1)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${giro.toFixed(1)})">${dibujoTarjeta(TARJETAS[k])}</g>`;
    })
    .join("");

  fotos.innerHTML = polaroids + tarjetas;
}

/* ---------- Visor: la foto o la tarjeta crece desde su lugar ---------- */
function mostrarSolo(elemento) {
  [visorMarco, visorTarjeta, visorActa].forEach((el) => {
    el.getAnimations().forEach((a) => a.cancel());
    el.hidden = el !== elemento;
  });
  activo = elemento;
}

function crecerDesde(origenEl) {
  visor.classList.add("visible");
  visor.setAttribute("aria-hidden", "false");

  const origen = origenEl.getBoundingClientRect();
  const destino = activo.getBoundingClientRect();
  const dx = origen.left + origen.width / 2 - (destino.left + destino.width / 2);
  const dy = origen.top + origen.height / 2 - (destino.top + destino.height / 2);
  const escala = Math.min(origen.width / destino.width, origen.height / destino.height);
  const giro = origenEl.dataset.giro;

  activo.dataset.dx = dx;
  activo.dataset.dy = dy;
  activo.dataset.escala = escala;
  activo.dataset.giro = giro;

  activo.animate(
    [
      { transform: `translate(${dx}px, ${dy}px) rotate(${giro}deg) scale(${escala})` },
      { transform: "none" },
    ],
    { duration: 600, easing: "cubic-bezier(.2, .9, .25, 1)" }
  );
}

// Agranda la foto para que use casi toda la pantalla (descontando el marco y el texto)
function ajustarFotoVisor() {
  const w = visorImg.naturalWidth, h = visorImg.naturalHeight;
  if (!w || !h) return;
  const razon = w / h;

  const m = getComputedStyle(visorMarco);
  const v = getComputedStyle(visor);
  const extraX = parseFloat(m.paddingLeft) + parseFloat(m.paddingRight);
  const extraY = parseFloat(m.paddingTop) + parseFloat(m.paddingBottom);
  const libreX = window.innerWidth - parseFloat(v.paddingLeft) - parseFloat(v.paddingRight) - extraX;
  const libreY = window.innerHeight - parseFloat(v.paddingTop) - parseFloat(v.paddingBottom) - extraY;

  // El texto de abajo ocupa más o menos según qué tan ancho quede, así que se ajusta varias veces
  let ancho = Math.min(libreX, libreY * razon);
  for (let i = 0; i < 4; i++) {
    visorImg.style.width = ancho + "px";
    visorImg.style.height = ancho / razon + "px";
    ancho = Math.min(libreX, (libreY - visorTexto.offsetHeight) * razon);
  }
  visorImg.style.width = ancho + "px";
  visorImg.style.height = ancho / razon + "px";
}

async function abrirVisor(foto) {
  const f = FOTOS[Number(foto.dataset.indice)];

  mostrarSolo(visorMarco);
  if (!visorImg.src.endsWith(f.src)) visorImg.src = f.src;
  visorImg.alt = f.texto || "";
  visorTexto.textContent = f.texto || "";
  try { await visorImg.decode(); } catch (e) { /* si falla, seguimos igual */ }
  ajustarFotoVisor();

  crecerDesde(foto);
}

function abrirTarjeta(tarjeta) {
  const t = TARJETAS[Number(tarjeta.dataset.indice)];

  mostrarSolo(visorTarjeta);
  tarjetaTitulo.textContent = t.titulo || "";
  tarjetaTexto.textContent = t.texto || "";

  crecerDesde(tarjeta);
}

async function abrirActa(hoja) {
  mostrarSolo(visorActa);
  try { await visorActa.querySelector("img").decode(); } catch (e) { /* seguimos igual */ }

  crecerDesde(hoja);
}

function cerrarVisor() {
  if (!visor.classList.contains("visible")) return;
  const { dx, dy, escala, giro } = activo.dataset;

  visor.classList.remove("visible");
  visor.setAttribute("aria-hidden", "true");
  activo.animate(
    [
      { transform: "none" },
      { transform: `translate(${dx}px, ${dy}px) rotate(${giro}deg) scale(${escala})` },
    ],
    { duration: 420, easing: "cubic-bezier(.5, 0, .75, 0)", fill: "forwards" }
  );
}

visor.addEventListener("click", cerrarVisor);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    cerrarVisor();
    cerrarRelato();
  }
});

/* =========================================================
   MENSAJES AL TOCAR LA HOJA
   Salen uno por uno, como si se escribieran. "pausa" es lo que
   se espera (en milisegundos) antes de pasar al siguiente.
   Tocar la pantalla acelera: primero termina de escribir y
   luego salta la pausa.
   ========================================================= */
const MENSAJES = [
  { texto: "¿Te acuerdas que durante unos días hablábamos sobre algo?", pausa: 1800 },
  { texto: "¿No?", pausa: 1600 },
  { texto: "Era algo que queríamos hacer en nuestra salida, pero por causas mayores, cambiábamos cada día y se nos olvidó.", pausa: 2200 },
  { texto: "Puesss, era esto:", pausa: 0 },
];

let sesionRelato = 0;       // sube cada vez que se abre/cierra, para cancelar lo anterior
let despertar = null;       // termina la espera actual (cuando se toca la pantalla)
let escribirRapido = false;
let relatoTerminado = false;

function esperar(ms) {
  return new Promise((resolver) => {
    const t = setTimeout(resolver, ms);
    despertar = () => { clearTimeout(t); resolver(); };
  });
}

async function contarRelato() {
  const sesion = ++sesionRelato;
  relatoTerminado = false;
  relatoTexto.textContent = "";
  relatoTexto.classList.remove("oculto");
  relato.classList.add("visible");
  relato.setAttribute("aria-hidden", "false");

  await esperar(800);

  for (let i = 0; i < MENSAJES.length; i++) {
    if (sesion !== sesionRelato) return;
    const { texto, pausa } = MENSAJES[i];

    escribirRapido = false;
    for (const letra of texto) {
      if (sesion !== sesionRelato) return;
      relatoTexto.textContent += letra;
      if (!escribirRapido) await esperar(45);
    }

    if (i === MENSAJES.length - 1) break; // el último se queda en pantalla

    await esperar(pausa);
    if (sesion !== sesionRelato) return;
    relatoTexto.classList.add("oculto");
    await esperar(450);
    if (sesion !== sesionRelato) return;
    relatoTexto.textContent = "";
    relatoTexto.classList.remove("oculto");
    await esperar(300);
  }

  if (sesion !== sesionRelato) return;
  relatoTerminado = true;
  alTerminarRelato();
}

// Después de "Puesss, era esto:" → pantalla blanca, arco, acta y firma
function alTerminarRelato() {
  const sesion = sesionRelato;
  setTimeout(() => {
    if (sesion === sesionRelato) iniciarFinal();
  }, 1800);
}

function cerrarRelato() {
  sesionRelato++;
  relatoTerminado = false;
  relato.classList.remove("visible");
  relato.setAttribute("aria-hidden", "true");
  if (despertar) despertar();
}

relato.addEventListener("click", () => {
  if (relatoTerminado) {
    iniciarFinal(); // tocar adelanta el final
    return;
  }
  escribirRapido = true;
  if (despertar) despertar();
});

/* ---------- Avisos de giro del teléfono ----------
   Al inicio: "voltear el teléfono". Al abrir la tapa: lo contrario, "enderezar". */
const DURACION_AVISO = 5000; // cuánto se queda la ventanita (milisegundos)
const TEXTO_VOLTEAR = "Te recomiendo voltear el teléfono";
const TEXTO_ENDEREZAR = "Te recomiendo enderezar el teléfono";
const textoAviso = aviso.querySelector("p");
let cerrarAvisoActual = null;

function mostrarAviso(texto = TEXTO_VOLTEAR, inverso = false) {
  if (cerrarAvisoActual) cerrarAvisoActual();
  textoAviso.textContent = texto;
  aviso.classList.toggle("aviso-inverso", inverso);

  // Si ya giró el teléfono como se le recomienda, la ventanita se quita sola
  const orientacion = window.matchMedia(inverso ? "(orientation: portrait)" : "(orientation: landscape)");
  let temporizador;
  const alCambiar = (e) => { if (e.matches) cerrar(); };
  function cerrar() {
    clearTimeout(temporizador);
    aviso.classList.remove("visible");
    aviso.removeEventListener("click", cerrar);
    orientacion.removeEventListener("change", alCambiar);
    if (cerrarAvisoActual === cerrar) cerrarAvisoActual = null;
  }
  cerrarAvisoActual = cerrar;

  setTimeout(() => { if (cerrarAvisoActual === cerrar) aviso.classList.add("visible"); }, 200);
  temporizador = setTimeout(cerrar, DURACION_AVISO);
  aviso.addEventListener("click", cerrar);
  orientacion.addEventListener("change", alCambiar);
}

/* ---------- Abrir y cerrar el regalo ---------- */
function alternarRegalo() {
  if (ocupado) return;
  ocupado = true;

  if (!abierto) {
    calcularZoom();
    generarFotos(); // las fotos están tapadas por la tapa, así que nadie ve el cambio
    regalo.classList.add("abriendo");
  } else {
    regalo.classList.remove("abierto");
    regalo.classList.add("cerrando");
  }
}

regalo.addEventListener("click", (e) => {
  const tarjeta = e.target.closest(".tarjeta");
  if (tarjeta) {
    abrirTarjeta(tarjeta);
    return;
  }

  const foto = e.target.closest(".polaroid");
  if (foto) {
    // Tocar una foto no cierra el regalo; las fotos reales se agrandan
    if (foto.classList.contains("portada")) abrirVisor(foto);
    return;
  }

  const hoja = e.target.closest(".hoja");
  if (hoja) {
    if (firmaHecha) abrirRevision(); // ya firmó: vuelve a ver el acta firmada
    else contarRelato();
    return;
  }
  alternarRegalo();
});

// La animación de la tapa avisa cuándo terminó
regalo.addEventListener("animationend", (e) => {
  if (!e.target.classList.contains("tapa")) return;

  if (regalo.classList.contains("abriendo")) {
    regalo.classList.remove("abriendo");
    regalo.classList.add("abierto");
    abierto = true;
    regalo.setAttribute("aria-label", "Volver a poner la tapa");
    // Con la tapa ya abierta, el aviso contrario: enderezar el teléfono (solo si está acostado)
    if (window.matchMedia("(orientation: landscape)").matches) {
      setTimeout(() => mostrarAviso(TEXTO_ENDEREZAR, true), 400);
    }
  } else if (regalo.classList.contains("cerrando")) {
    regalo.classList.remove("cerrando");
    abierto = false;
    regalo.setAttribute("aria-label", "Abrir el regalo");
  }
  ocupado = false;
});

window.addEventListener("resize", () => {
  calcularZoom();
  // Si hay una foto abierta y giran el teléfono, se vuelve a ajustar
  if (visor.classList.contains("visible") && activo === visorMarco) ajustarFotoVisor();
});
calcularZoom();
generarFotos();
mostrarAviso();

/* =========================================================
   FINAL: pantalla blanca → arco → acta → firma → imagen única
   ========================================================= */
const final = document.getElementById("final");
const actaImg = document.getElementById("actaImg");
const firmaZona = document.getElementById("firmaZona");
const firmaSobre = document.getElementById("firmaSobre");
const firmar = document.getElementById("firmar");
const lienzo = document.getElementById("firmaLienzo");
const ctx = lienzo.getContext("2d");
const firmaBorrar = document.getElementById("firmaBorrar");
const firmaListo = document.getElementById("firmaListo");
const finalBotones = document.getElementById("finalBotones");
const btnGuardar = document.getElementById("btnGuardar");
const btnCompartir = document.getElementById("btnCompartir");
const btnRepetir = document.getElementById("btnRepetir");

const ACTA_ORIGINAL = "acta.jpeg";
const NOMBRE_ARCHIVO = "acta-de-matrimonio.png";

/* Zona de la firma sobre el acta, como fracción de la imagen (0 a 1).
   Es el espacio encima de "Firma de la novia". Si quieres moverla:
   x = qué tan a la derecha empieza, y = qué tan abajo, w = ancho, h = alto. */
const FIRMA = { x: 0.632, y: 0.618, w: 0.245, h: 0.107 };

const COLOR_TINTA = "#1c2f7a";
const GROSOR_TINTA = 18; // en píxeles del lienzo interno (900 de ancho); más número = más gruesa

let finalIniciado = false;
let hayTrazo = false;
let dibujando = false;
let ultimo = null;
let urlFinal = null;
let blobFinal = null;

function ponerZona(el) {
  el.style.left = FIRMA.x * 100 + "%";
  el.style.top = FIRMA.y * 100 + "%";
  el.style.width = FIRMA.w * 100 + "%";
  el.style.height = FIRMA.h * 100 + "%";
}
ponerZona(firmaZona);
ponerZona(firmaSobre);

function iniciarFinal() {
  if (finalIniciado) return;
  finalIniciado = true;

  final.classList.add("visible");           // 1) pantalla en blanco
  final.setAttribute("aria-hidden", "false");
  setTimeout(cerrarRelato, 1000);           // el fondo oscuro ya quedó tapado

  setTimeout(() => final.classList.add("con-arco"), 1100);  // 2) arco con flores
  setTimeout(() => final.classList.add("con-acta"), 2900);  // 3) el acta
  setTimeout(mostrarControles, 4600);                        // 4) lupa y botón "Firma"
}

/* ---------- Seguro: si tu index.html o styles.css son de una versión vieja, se completan solos ---------- */
function asegurarElementos() {
  const crear = (html) => { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; };

  if (!document.getElementById("estilosLupa")) {
    const st = document.createElement("style");
    st.id = "estilosLupa";
    st.textContent = `/* =========================================================
   Lupa, botón "Firma" y confeti
   ========================================================= */
.final-botones { justify-items: center; animation: aparecer-botones .8s both; }
@keyframes aparecer-botones { from { opacity: 0; transform: translateY(calc(-50% + 12px)); } to { opacity: 1; transform: translateY(-50%); } }
.final-botones .btn-lupa { width: 56px; height: 56px; padding: 0; display: grid; place-items: center; }
.final-botones .btn-lupa svg { width: 30px; height: 30px; }
.final-botones .btn-firma {
  width: auto; height: auto; padding: .55rem 1.3rem;
  border-radius: 999px; background: #c4546f; color: #fff;
  font-family: "Bradley Hand", "Segoe Print", "Comic Sans MS", cursive;
  font-size: 1.25rem;
}
.final.con-controles .final-acta { cursor: zoom-in; }

/* Acta agrandada: se puede deslizar para leerla toda */
.lupa-visor {
  position: absolute; inset: 0; z-index: 4;
  display: flex; padding: 1rem;
  overflow: auto; -webkit-overflow-scrolling: touch;
  background: rgba(255, 255, 255, .97);
  cursor: zoom-out;
  visibility: hidden; opacity: 0;
  transition: opacity .4s, visibility 0s .4s;
}
.lupa-visor.visible { visibility: visible; opacity: 1; transition: opacity .4s; }
.lupa-visor img {
  display: block; margin: auto;
  width: min(94vw, 760px); height: auto;
  border-radius: 6px; box-shadow: 0 20px 50px -10px rgba(0, 0, 0, .4);
  user-select: none; -webkit-user-drag: none;
}
.lupa-cerrar {
  position: fixed; top: .6rem; right: .6rem; z-index: 2;
  width: 44px; height: 44px; border-radius: 50%;
  border: 2px solid #c4546f; background: #fff6ea; color: #c4546f;
  font-size: 1.2rem; cursor: pointer; box-shadow: 0 6px 14px rgba(0, 0, 0, .25);
}

.confeti { position: absolute; inset: 0; z-index: 8; width: 100%; height: 100%; pointer-events: none; }

/* Celular parado: los botones van abajo, en fila */
@media (orientation: portrait) {
  .final-botones {
    right: auto; left: 50%; top: auto; bottom: 1rem;
    display: flex; flex-wrap: wrap; justify-content: center; align-items: center;
    transform: translateX(-50%); animation-name: aparecer-botones-v;
  }
}
@keyframes aparecer-botones-v { from { opacity: 0; } to { opacity: 1; } }
@media (max-height: 520px) {
  .final-botones { gap: .4rem; }
  .final-botones button { width: 42px; height: 42px; }
  .final-botones .btn-lupa { width: 50px; height: 50px; }
  .final-botones .btn-firma { width: auto; height: auto; padding: .35rem 1.1rem; font-size: 1.1rem; }
}

/* Botón para volver a la caja (cuando se vuelve a abrir el acta) */
.final-volver {
  position: absolute; top: .6rem; left: .6rem; z-index: 7;
  padding: .4rem 1.1rem; border-radius: 999px;
  border: 2px solid #c4546f; background: #fff6ea; color: #c4546f;
  font-family: "Bradley Hand", "Segoe Print", "Comic Sans MS", cursive;
  font-size: 1.1rem; cursor: pointer; box-shadow: 0 6px 14px rgba(0, 0, 0, .25);
}

/* ---------- Aviso al abrir la tapa: "enderezar el teléfono" (el giro al revés) ---------- */
.aviso-inverso .aviso-giro { animation-name: enderezar-telefono; }
@keyframes enderezar-telefono {
  0%, 15%   { transform: rotate(-90deg); }
  50%, 85%  { transform: rotate(0deg); }
  100%      { transform: rotate(-90deg); }
}`;
    document.head.appendChild(st);
  }
  if (!document.getElementById("btnLupa")) {
    finalBotones.prepend(
      crear('<button type="button" class="btn-lupa" id="btnLupa" title="Agrandar el acta" aria-label="Agrandar el acta"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15 15 L21 21" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg></button>'),
    );
  }
  if (!document.getElementById("btnFirma")) {
    const lupa = document.getElementById("btnLupa");
    lupa.after(crear('<button type="button" class="btn-firma" id="btnFirma">Firma</button>'));
  }
  // Guardar y repetir solo aparecen después de firmar
  btnGuardar.hidden = true;
  btnRepetir.hidden = true;
  btnCompartir.hidden = true;

  if (!document.getElementById("firmaCancelar")) {
    document.getElementById("firmaBorrar").before(crear('<button type="button" id="firmaCancelar">Cancelar</button>'));
  }
  if (!document.getElementById("lupaVisor")) {
    final.appendChild(crear('<div class="lupa-visor" id="lupaVisor" aria-hidden="true"><button type="button" class="lupa-cerrar" id="lupaCerrar" aria-label="Cerrar">&#10005;</button><img id="lupaImg" alt="Acta de matrimonio ampliada" draggable="false"></div>'));
  }
  if (!document.getElementById("btnVolver")) {
    final.appendChild(crear('<button type="button" class="final-volver" id="btnVolver" hidden>&larr; Volver</button>'));
  }
  if (!document.getElementById("confeti")) {
    final.appendChild(crear('<canvas class="confeti" id="confeti" aria-hidden="true"></canvas>'));
  }
}
asegurarElementos();

/* ---------- Lupa y botón "Firma" ---------- */
const btnLupa = document.getElementById("btnLupa");
const btnFirma = document.getElementById("btnFirma");
const lupaVisor = document.getElementById("lupaVisor");
const lupaImg = document.getElementById("lupaImg");
const lupaCerrar = document.getElementById("lupaCerrar");
const finalActa = document.getElementById("finalActa");
const firmaCancelar = document.getElementById("firmaCancelar");
const btnVolver = document.getElementById("btnVolver");
let controlesListos = false;
let firmaHecha = false;        // ya firmó: al tocar la hoja otra vez se ve el acta firmada
let salidaTimer = null;

const SEGUNDOS_ANTES_DE_SALIR = 6; // después del último mensaje, cuánto espera para volver a la caja

function mostrarControles() {
  controlesListos = true;
  final.classList.add("con-controles");
  finalBotones.hidden = false;
  firmaZona.classList.add("visible");
}

function abrirLupa() {
  if (!controlesListos) return;
  lupaImg.src = actaImg.currentSrc || actaImg.src; // si ya está firmada, se ve la firmada
  lupaVisor.classList.add("visible");
  lupaVisor.setAttribute("aria-hidden", "false");
  lupaVisor.scrollTop = 0;
}

function cerrarLupa() {
  lupaVisor.classList.remove("visible");
  lupaVisor.setAttribute("aria-hidden", "true");
}

btnLupa.addEventListener("click", abrirLupa);
finalActa.addEventListener("click", abrirLupa);
lupaVisor.addEventListener("click", cerrarLupa); // tocar cualquier parte (o la X) la cierra
document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarLupa(); });
btnFirma.addEventListener("click", abrirFirma);
firmaCancelar.addEventListener("click", cerrarFirma);

/* ---------- Ventana "Haz tu firma en esta área" ---------- */
async function abrirFirma() {
  try { await actaImg.decode(); } catch (e) { /* seguimos igual */ }

  // El lienzo tiene la misma proporción que la zona de firma del acta
  const ratio = (FIRMA.w * actaImg.naturalWidth) / (FIRMA.h * actaImg.naturalHeight) || 2.3;
  firmar.style.setProperty("--ratio", ratio.toFixed(3));
  lienzo.width = 900;
  lienzo.height = Math.round(900 / ratio);
  borrarFirma();

  firmaZona.classList.add("visible");
  firmar.classList.add("visible");
  firmar.setAttribute("aria-hidden", "false");
}

function cerrarFirma() {
  firmar.classList.remove("visible");
  firmar.setAttribute("aria-hidden", "true");
}

function borrarFirma() {
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  hayTrazo = false;
  firmaListo.disabled = true;
}

function puntoDelDedo(e) {
  const r = lienzo.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) * lienzo.width) / r.width,
    y: ((e.clientY - r.top) * lienzo.height) / r.height,
  };
}

function configurarTinta() {
  ctx.strokeStyle = COLOR_TINTA;
  ctx.fillStyle = COLOR_TINTA;
  ctx.lineWidth = GROSOR_TINTA;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}

lienzo.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  lienzo.setPointerCapture(e.pointerId);
  dibujando = true;
  configurarTinta();
  ultimo = puntoDelDedo(e);
  ctx.beginPath();
  ctx.arc(ultimo.x, ultimo.y, GROSOR_TINTA / 2, 0, Math.PI * 2); // un punto si solo toca
  ctx.fill();
  hayTrazo = true;
  firmaListo.disabled = false;
});

lienzo.addEventListener("pointermove", (e) => {
  if (!dibujando) return;
  const p = puntoDelDedo(e);
  ctx.beginPath();
  ctx.moveTo(ultimo.x, ultimo.y);
  ctx.lineTo(p.x, p.y);
  ctx.stroke();
  ultimo = p;
});

["pointerup", "pointercancel"].forEach((tipo) =>
  lienzo.addEventListener(tipo, () => { dibujando = false; })
);

firmaBorrar.addEventListener("click", borrarFirma);

firmaListo.addEventListener("click", () => {
  if (!hayTrazo) return;
  // 1) la firma se ve encima del acta
  firmaSobre.width = lienzo.width;
  firmaSobre.height = lienzo.height;
  firmaSobre.getContext("2d").drawImage(lienzo, 0, 0);
  firmaZona.classList.remove("visible");
  cerrarFirma();
  btnFirma.hidden = true;
  firmaHecha = true;
  setTimeout(() => {
    firmaSobre.classList.add("visible");
    lanzarConfeti(); // ¡confeti!
  }, 450);
  // 2) y luego, con calma, todo se junta en una sola imagen
  setTimeout(componerImagen, 2800);
});

/* ---------- Acta + firma = una sola imagen ---------- */
function componerImagen() {
  const W = actaImg.naturalWidth;
  const H = actaImg.naturalHeight;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  g.imageSmoothingQuality = "high";
  g.drawImage(actaImg, 0, 0, W, H);
  g.drawImage(lienzo, FIRMA.x * W, FIRMA.y * H, FIRMA.w * W, FIRMA.h * H);

  try {
    c.toBlob((blob) => {
      if (!blob) return;
      if (urlFinal) URL.revokeObjectURL(urlFinal);
      blobFinal = blob;
      urlFinal = URL.createObjectURL(blob);

      // La imagen del acta se reemplaza por la imagen única (ya con la firma dentro)
      const nueva = new Image();
      nueva.onload = () => {
        actaImg.src = urlFinal;
        firmaSobre.classList.remove("visible");
        mostrarBotonesFinales();
        alTerminarImagen();
      };
      nueva.src = urlFinal;
    }, "image/png");
  } catch (err) {
    // Pasa si la página se abre como archivo local (file://): el navegador bloquea guardar el canvas
    console.warn("No se pudo generar la imagen única. Abre la página desde un servidor/hosting.", err);
  }
}

function mostrarBotonesFinales() {
  btnGuardar.hidden = false;
  btnRepetir.hidden = false;
  const archivo = new File([blobFinal], NOMBRE_ARCHIVO, { type: "image/png" });
  btnCompartir.hidden = !(navigator.canShare && navigator.canShare({ files: [archivo] }));
}

// Cuando la imagen única ya está lista: se descarga sola y salen los mensajes del final
function alTerminarImagen() {
  descargarImagen();
  setTimeout(contarCierre, 1500);
}

/* =========================================================
   MENSAJES DEL FINAL
   Salen uno por uno, escribiéndose. "pausa" = espera (ms) antes
   del siguiente. El último se queda en pantalla; al terminar de
   escribirse, tocar cierra el mensaje y deja ver el acta firmada.
   Mientras se escribe, tocar acelera.
   ========================================================= */
const MENSAJES_FINAL = [
  { texto: "Pues, era esto que tanto quería hacer", pausa: 2200 },
  { texto: "Y con esto...", pausa: 2400 },
  { texto: "Prometo seguirte amandote, cuidandote y apoyandote, aun más, hasta el día en que pueda jurarte todo eso, para siempre frente al altar.", pausa: 0 },
];

const cierre = document.getElementById("cierre");
const cierreTexto = document.getElementById("cierreTexto");
let sesionCierre = 0;
let despertarCierre = null;
let rapidoCierre = false;
let cierreTerminado = false;

function esperarCierre(ms) {
  return new Promise((resolver) => {
    const t = setTimeout(resolver, ms);
    despertarCierre = () => { clearTimeout(t); resolver(); };
  });
}

async function contarCierre() {
  const sesion = ++sesionCierre;
  cierreTerminado = false;
  cierreTexto.textContent = "";
  cierreTexto.classList.remove("oculto");
  cierre.classList.add("visible");
  cierre.setAttribute("aria-hidden", "false");

  await esperarCierre(900);

  for (let i = 0; i < MENSAJES_FINAL.length; i++) {
    if (sesion !== sesionCierre) return;
    const { texto, pausa } = MENSAJES_FINAL[i];

    rapidoCierre = false;
    for (const letra of texto) {
      if (sesion !== sesionCierre) return;
      cierreTexto.textContent += letra;
      if (!rapidoCierre) await esperarCierre(45);
    }

    if (i === MENSAJES_FINAL.length - 1) break; // el último se queda

    await esperarCierre(pausa);
    if (sesion !== sesionCierre) return;
    cierreTexto.classList.add("oculto");
    await esperarCierre(450);
    if (sesion !== sesionCierre) return;
    cierreTexto.textContent = "";
    cierreTexto.classList.remove("oculto");
    await esperarCierre(300);
  }

  if (sesion !== sesionCierre) return;
  cierreTerminado = true;
  // unos segundos después, vuelve solo a la caja abierta
  setTimeout(() => {
    if (sesion === sesionCierre && cierreTerminado) salirDelFinal();
  }, SEGUNDOS_ANTES_DE_SALIR * 1000);
}

cierre.addEventListener("click", () => {
  if (cierreTerminado) {
    salirDelFinal(); // tocar adelanta la salida
    return;
  }
  rapidoCierre = true;
  if (despertarCierre) despertarCierre();
});

/* ---------- Salir del acta y volver a la caja abierta ---------- */
function salirDelFinal() {
  sesionCierre++;
  cierreTerminado = false;
  cerrarLupa();
  cerrarFirma();
  final.classList.remove("visible");
  final.setAttribute("aria-hidden", "true");
  clearTimeout(salidaTimer);
  salidaTimer = setTimeout(() => {
    final.classList.remove("con-arco", "con-acta", "con-controles");
    cierre.classList.remove("visible");
    cierre.setAttribute("aria-hidden", "true");
    btnVolver.hidden = true;
  }, 1100);
}

/* ---------- Volver a entrar al acta (ya firmada) tocando la hoja ---------- */
function puedeCompartir() {
  if (!blobFinal || !navigator.canShare) return false;
  return navigator.canShare({ files: [new File([blobFinal], NOMBRE_ARCHIVO, { type: "image/png" })] });
}

function abrirRevision() {
  clearTimeout(salidaTimer);
  sesionCierre++;
  cierreTerminado = false;
  cierre.classList.remove("visible");
  cierre.setAttribute("aria-hidden", "true");
  final.classList.remove("con-arco", "con-acta", "con-controles");
  finalBotones.hidden = true;
  void final.offsetWidth; // para que la animación empiece de cero
  final.classList.add("visible");
  final.setAttribute("aria-hidden", "false");
  btnVolver.hidden = false;

  const sigue = () => final.classList.contains("visible");
  setTimeout(() => { if (sigue()) final.classList.add("con-arco"); }, 500);
  setTimeout(() => { if (sigue()) final.classList.add("con-acta"); }, 1700);
  setTimeout(() => {
    if (!sigue()) return;
    controlesListos = true;
    final.classList.add("con-controles");
    firmaZona.classList.remove("visible");
    btnFirma.hidden = true;
    btnRepetir.hidden = true;
    btnGuardar.hidden = !urlFinal;
    btnCompartir.hidden = !puedeCompartir();
    finalBotones.hidden = false;
  }, 2900);
}

btnVolver.addEventListener("click", salirDelFinal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !btnVolver.hidden) salirDelFinal();
});

function descargarImagen() {
  if (!urlFinal) return;
  const a = document.createElement("a");
  a.href = urlFinal;
  a.download = NOMBRE_ARCHIVO;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
btnGuardar.addEventListener("click", descargarImagen);

btnCompartir.addEventListener("click", async () => {
  if (!blobFinal) return;
  const archivo = new File([blobFinal], NOMBRE_ARCHIVO, { type: "image/png" });
  try { await navigator.share({ files: [archivo], title: "Acta de matrimonio" }); } catch (e) { /* canceló */ }
});

btnRepetir.addEventListener("click", () => {
  sesionCierre++;
  firmaHecha = false;
  btnGuardar.hidden = true;
  btnCompartir.hidden = true;
  btnRepetir.hidden = true;
  btnFirma.hidden = false;
  actaImg.src = ACTA_ORIGINAL; // vuelve al acta limpia
  firmaZona.classList.add("visible");
  abrirFirma();
});


/* =========================================================
   CONFETI (sale desde las dos esquinas de abajo y cae del techo)
   ========================================================= */
const confeti = document.getElementById("confeti");
let confetiActivo = false;

function lanzarConfeti() {
  if (confetiActivo) return;
  confetiActivo = true;

  const cx = confeti.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const W = confeti.clientWidth;
  const H = confeti.clientHeight;
  confeti.width = W * dpr;
  confeti.height = H * dpr;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colores = ["#e26384", "#f4a921", "#7fb2e5", "#ffd980", "#f08ea4", "#4fa36a", "#c4546f", "#ffffff"];
  const piezas = [];
  const grados = Math.PI / 180;

  function crear(x, y, ang, vel) {
    piezas.push({
      x, y,
      vx: Math.cos(ang) * vel,
      vy: Math.sin(ang) * vel,
      g: 0.26 + Math.random() * 0.1,
      giro: Math.random() * 6.28,
      vgiro: (Math.random() - 0.5) * 0.3,
      aleteo: Math.random() * 6.28,
      tam: 5 + Math.random() * 6,
      color: colores[(Math.random() * colores.length) | 0],
      corazon: Math.random() < 0.18,
    });
  }

  const fuerza = Math.sqrt(H);
  for (let i = 0; i < 90; i++) {
    crear(0, H, -azar(40, 80) * grados, azar(0.8, 1.25) * fuerza);                // esquina izquierda
    crear(W, H, -Math.PI + azar(40, 80) * grados, azar(0.8, 1.25) * fuerza);      // esquina derecha
  }

  const inicio = performance.now();
  function cuadro(ahora) {
    const t = ahora - inicio;
    if (t < 1500) {                                    // lluvia desde arriba
      for (let k = 0; k < 3; k++) crear(azar(0, W), -10, Math.PI / 2 + azar(-0.3, 0.3), azar(1, 3));
    }
    cx.clearRect(0, 0, W, H);

    for (let i = piezas.length - 1; i >= 0; i--) {
      const p = piezas[i];
      p.vx *= 0.992;
      p.vy = p.vy * 0.992 + p.g;
      p.x += p.vx;
      p.y += p.vy;
      p.giro += p.vgiro;
      p.aleteo += 0.15;
      if (p.y > H + 20) { piezas.splice(i, 1); continue; }

      cx.save();
      cx.translate(p.x, p.y);
      cx.rotate(p.giro);
      cx.scale(1, Math.cos(p.aleteo));
      cx.fillStyle = p.color;
      if (p.corazon) {
        const s = p.tam / 10;
        cx.scale(s, s);
        cx.beginPath();
        cx.moveTo(0, 7);
        cx.bezierCurveTo(-14, -2, -9, -14, -3.5, -11);
        cx.bezierCurveTo(-1.5, -10, 0, -8, 0, -8);
        cx.bezierCurveTo(0, -8, 1.5, -10, 3.5, -11);
        cx.bezierCurveTo(9, -14, 14, -2, 0, 7);
        cx.fill();
      } else {
        cx.fillRect(-p.tam / 2, -p.tam / 4, p.tam, p.tam / 2);
      }
      cx.restore();
    }

    if (piezas.length > 0 || t < 1500) {
      requestAnimationFrame(cuadro);
    } else {
      cx.clearRect(0, 0, W, H);
      confetiActivo = false;
    }
  }
  requestAnimationFrame(cuadro);
}
