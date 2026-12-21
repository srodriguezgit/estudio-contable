"use strict";

/* ==================================================
   MENÚ MÓVIL
================================================== */

const botonMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu-principal");

const vistaMovil = window.matchMedia("(max-width: 980px)");

function cambiarMenu(abierto) {

  botonMenu.setAttribute(
    "aria-expanded",
    String(abierto)
  );

  botonMenu.setAttribute(
    "aria-label",
    abierto ? "Cerrar menú" : "Abrir menú"
  );

  menu.hidden = !abierto;

}

function adaptarMenu() {

  botonMenu.hidden = !vistaMovil.matches;

  cambiarMenu(!vistaMovil.matches);

}

botonMenu.addEventListener("click", () => {

  const abierto =
    botonMenu.getAttribute("aria-expanded") === "true";

  cambiarMenu(!abierto);

});

menu.addEventListener("click", (evento) => {

  const enlace = evento.target.closest("a");

  if (!enlace || !vistaMovil.matches) {
    return;
  }

  cambiarMenu(false);

  const destino = document.querySelector(
    enlace.getAttribute("href")
  );

  if (destino) {

    destino.setAttribute("tabindex", "-1");

    destino.focus({
      preventScroll: true
    });

    destino.addEventListener(
      "blur",
      () => destino.removeAttribute("tabindex"),
      { once: true }
    );

  }

});

document.addEventListener("keydown", (evento) => {

  const abierto =
    botonMenu.getAttribute("aria-expanded") === "true";

  if (
    evento.key === "Escape" &&
    vistaMovil.matches &&
    abierto
  ) {

    cambiarMenu(false);

    botonMenu.focus();

  }

});

document.addEventListener("click", (evento) => {

  if (!vistaMovil.matches) {
    return;
  }

  const abierto =
    botonMenu.getAttribute("aria-expanded") === "true";

  if (
    abierto &&
    !evento.target.closest(".navegacion")
  ) {

    cambiarMenu(false);

  }

});

document.querySelector(".navegacion .marca").addEventListener("click", () => {
  if (vistaMovil.matches) {
    cambiarMenu(false);
  }
});
vistaMovil.addEventListener("change", adaptarMenu);

adaptarMenu();


/* ==================================================
   ANIMACIONES AL RECORRER LA PÁGINA
================================================== */

const movimientoReducido = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

const elementosRevelables = document.querySelectorAll(
  ".revelar"
);

if (
  !movimientoReducido.matches &&
  "IntersectionObserver" in window
) {

  const observador = new IntersectionObserver(

    (entradas, observer) => {

      entradas.forEach((entrada) => {

        if (!entrada.isIntersecting) {
          return;
        }

        entrada.target.classList.add("is-visible");

        // Cada elemento se anima una sola vez.
        observer.unobserve(entrada.target);

      });

    },

    {
      threshold: 0.12,
      rootMargin: "0px 0px -15px 0px"
    }

  );

  elementosRevelables.forEach((elemento) => {

    observador.observe(elemento);

  });

  document.documentElement.classList.add(
  "animaciones-activas"
);

  movimientoReducido.addEventListener(
    "change",
    (evento) => {

      if (evento.matches) {

        observador.disconnect();

        document.documentElement.classList.remove(
  "animaciones-activas"
);

      }

    }
  );

}


/* ==================================================
   NAVEGACIÓN ACTIVA SEGÚN LA SECCIÓN
================================================== */

const encabezado = document.querySelector(".encabezado");

const enlacesNavegacion = Array.from(
  document.querySelectorAll(
    '#menu-principal a[href^="#"]'
  )
);

const secciones = enlacesNavegacion

  .map((enlace) => {

    return document.querySelector(
      enlace.getAttribute("href")
    );

  })

  .filter(Boolean);

let seccionActiva = "";

let actualizacionPendiente = false;

function marcarSeccion(id) {

  if (id === seccionActiva) {
    return;
  }

  seccionActiva = id;

  enlacesNavegacion.forEach((enlace) => {

    const corresponde =
      enlace.getAttribute("href") === `#${id}`;

    if (corresponde) {

      enlace.setAttribute(
        "aria-current",
        "location"
      );

    } else {

      enlace.removeAttribute("aria-current");

    }

  });

}

function actualizarNavegacion() {

  const posicionReferencia =
    encabezado.offsetHeight +
    window.innerHeight * 0.2;

  let idActivo = "inicio";

  secciones.forEach((seccion) => {

    const posicion = seccion.getBoundingClientRect();

    if (posicion.top <= posicionReferencia) {

      idActivo = seccion.id;

    }

  });

  const finDePagina =

    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 30;

  if (finDePagina) {

    idActivo = "contacto";

  }

  marcarSeccion(idActivo);

  actualizacionPendiente = false;

}

window.addEventListener(

  "scroll",

  () => {

    if (actualizacionPendiente) {
      return;
    }

    actualizacionPendiente = true;

    window.requestAnimationFrame(
      actualizarNavegacion
    );

  },

  { passive: true }

);

window.addEventListener(
  "resize",
  actualizarNavegacion
);

actualizarNavegacion();


/* ==================================================
   PREGUNTAS FRECUENTES
================================================== */

const preguntas = document.querySelectorAll(
  ".pregunta"
);

preguntas.forEach((pregunta) => {

  pregunta.addEventListener("toggle", () => {

    if (!pregunta.open) {
      return;
    }

    preguntas.forEach((otraPregunta) => {

      if (
        otraPregunta !== pregunta &&
        otraPregunta.open
      ) {

        otraPregunta.open = false;

      }

    });

  });

});


/* ==================================================
   CONTACTO CONTEXTUALIZADO
================================================== */

const camposConsulta = document.querySelector(
  "#campos-consulta"
);

const selectorPerfil = document.querySelector(
  "#perfil"
);

const selectorServicio = document.querySelector(
  "#servicio"
);

const enlaceConsulta = document.querySelector(
  "#enlace-consulta"
);

const emailDesarrollador = "srodriguez.git@gmail.com";

const perfiles = {

  general: "Actividad a definir",

  profesional: "Profesional independiente",

  comercio: "Comercio o emprendimiento",

  empresa: "Pequeña o mediana empresa",

  otra: "Otra actividad"

};

const servicios = {

  general: "Consulta general",

  monotributo: "Monotributo y autónomos",

  impuestos: "Liquidación de impuestos",

  contabilidad: "Contabilidad y balances",

  sueldos: "Sueldos y cargas sociales",

  inicio: "Inicio de actividades",

  pymes: "Asesoramiento para pymes"

};

function actualizarContacto() {

  const perfilSeleccionado =

    perfiles[selectorPerfil.value] ||
    perfiles.general;

  const servicioSeleccionado =

    servicios[selectorServicio.value] ||
    servicios.general;

  const asunto =

    "Consulta sobre la demo de Rivas y Asociados";

  const mensaje = [

    "Hola Santiago.",

    "",

    "Estoy probando la web demostrativa de Rivas y Asociados.",

    "",

    "Información seleccionada:",

    `Actividad: ${perfilSeleccionado}`,

    `Servicio: ${servicioSeleccionado}`,

    "",

    "Me interesa conocer cómo se podría implementar una web con esta funcionalidad.",

    "",

    "Saludos."

  ].join("\n");

  enlaceConsulta.href =

    `mailto:${emailDesarrollador}` +

    `?subject=${encodeURIComponent(asunto)}` +

    `&body=${encodeURIComponent(mensaje)}`;

}

selectorPerfil.addEventListener(
  "change",
  actualizarContacto
);

selectorServicio.addEventListener(
  "change",
  actualizarContacto
);


/* ==================================================
   CONECTAR SERVICIOS CON EL CONTACTO
================================================== */

function enfocarConsulta(selector) {
  if (window.matchMedia("(pointer: coarse)").matches) {
    const contacto = document.querySelector("#contacto");
    contacto.setAttribute("tabindex", "-1");
    contacto.focus({ preventScroll: true });
    contacto.addEventListener(
      "blur",
      () => contacto.removeAttribute("tabindex"),
      { once: true }
    );
  } else {
    selector.focus({ preventScroll: true });
  }
}
const enlacesServicio = document.querySelectorAll(
  "[data-servicio]"
);

enlacesServicio.forEach((enlace) => {
  const fila = enlace.closest(".servicio");
  let finPresion;

  enlace.addEventListener("pointerdown", (evento) => {
    if (evento.pointerType !== "touch") return;

    clearTimeout(finPresion);
    fila.classList.add("servicio-presionado");
  });

  enlace.addEventListener("pointerup", (evento) => {
    if (evento.pointerType !== "touch") return;

    finPresion = setTimeout(() => {
      fila.classList.remove("servicio-presionado");
    }, 120);
  });

  enlace.addEventListener("pointercancel", () => {
    clearTimeout(finPresion);
    fila.classList.remove("servicio-presionado");
  });


  enlace.addEventListener("click", () => {

    const servicio = enlace.dataset.servicio;

    const existe = Array.from(
      selectorServicio.options
    ).some((opcion) => opcion.value === servicio);

    if (!existe) {
      return;
    }

    selectorServicio.value = servicio;

    actualizarContacto();

    enfocarConsulta(selectorServicio);

  });

});


/* ==================================================
   CONECTAR TIPOS DE CLIENTES CON EL CONTACTO
================================================== */

const enlacesPerfil = document.querySelectorAll(
  "[data-perfil]"
);

enlacesPerfil.forEach((enlace) => {

  enlace.addEventListener("click", () => {

    const perfil = enlace.dataset.perfil;

    const existe = Array.from(
      selectorPerfil.options
    ).some((opcion) => opcion.value === perfil);

    if (!existe) {
      return;
    }

    selectorPerfil.value = perfil;

    actualizarContacto();

    enfocarConsulta(selectorPerfil);

  });

});


/* ==================================================
   INICIALIZACIÓN DEL CONTACTO
================================================== */

camposConsulta.hidden = false;

actualizarContacto();

/* ==================================================
   NAVEGACIÓN DINÁMICA SEGÚN EL SCROLL
================================================== */

let scrollAnterior = Math.max(0, window.scrollY);
let desplazamientoAcumulado = 0;
let scrollPendiente = false;
let navegacionPorAncla = false;
let finNavegacionPorAncla;

function mostrarEncabezado() {
  encabezado.classList.remove("encabezado-oculto");
  desplazamientoAcumulado = 0;
}

/* Los saltos intencionales respetan el espacio reservado para la barra. */
function finalizarNavegacionPorAncla() {
  navegacionPorAncla = false;
  desplazamientoAcumulado = 0;
  scrollAnterior = Math.max(0, window.scrollY);
}

document.addEventListener("click", (evento) => {
  const enlace = evento.target.closest('a[href^="#"]');
  if (!enlace || !document.querySelector(enlace.getAttribute("href"))) {
    return;
  }

  navegacionPorAncla = true;
  mostrarEncabezado();
  clearTimeout(finNavegacionPorAncla);
  finNavegacionPorAncla = setTimeout(finalizarNavegacionPorAncla, 220);
});
function gestionarVisibilidadEncabezado() {

  const scrollActual = Math.max(
    0,
    Math.min(
      window.scrollY,
      document.documentElement.scrollHeight - window.innerHeight
    )
  );

  const diferencia = scrollActual - scrollAnterior;

  scrollAnterior = scrollActual;

  if (navegacionPorAncla) {
    mostrarEncabezado();
    clearTimeout(finNavegacionPorAncla);
    finNavegacionPorAncla = setTimeout(finalizarNavegacionPorAncla, 160);
    return;
  }

  const menuAbierto =
    vistaMovil.matches &&
    botonMenu.getAttribute("aria-expanded") === "true";

  const navegacionConTeclado =
    encabezado.querySelector(":focus-visible") !== null;

  if (
    scrollActual <= encabezado.offsetHeight ||
    menuAbierto ||
    navegacionConTeclado
  ) {
    mostrarEncabezado();
    return;
  }

  if (diferencia === 0) {
    return;
  }

  if (
    Math.sign(diferencia) !==
    Math.sign(desplazamientoAcumulado)
  ) {
    desplazamientoAcumulado = 0;
  }

  desplazamientoAcumulado += diferencia;

  if (desplazamientoAcumulado > 26) {

    encabezado.classList.add("encabezado-oculto");

    desplazamientoAcumulado = 0;

  } else if (desplazamientoAcumulado < -12) {

    mostrarEncabezado();

  }

}

window.addEventListener(
  "scroll",
  () => {

    if (scrollPendiente) {
      return;
    }

    scrollPendiente = true;

    requestAnimationFrame(() => {

      gestionarVisibilidadEncabezado();

      scrollPendiente = false;

    });

  },
  { passive: true }
);

encabezado.addEventListener(
  "focusin",
  mostrarEncabezado
);

botonMenu.addEventListener(
  "click",
  mostrarEncabezado
);

window.addEventListener("resize", () => {

  scrollAnterior = Math.max(0, window.scrollY);

  mostrarEncabezado();

});