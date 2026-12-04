const dias = document.querySelectorAll(".dia");

const modal = document.querySelector(".modal");
const cerrar = document.getElementById("cerrar");

const tituloCarta = document.getElementById("tituloCarta");
const imagenCarta = document.getElementById("imagenCarta");
let enlaceActual = "";
const mensaje = document.getElementById("mensaje");

const CLAVE_DIAS_ABIERTOS = "calendarioAdvientoDiasAbiertos";

const contenidoDias = {
  1: {
    titulo: "Día 01 ✨",
    imagen: "imgdia1.jpg",
    mensaje: "Mi amor, hoy comienza este pequeño calendario de adviento que preparé para ti con mucho amor. Está lleno de detalles o mensajes. Quiero que descubras cada sorpresa y recuerdes lo importante que eres para mí. Te Amo mucho 💌 "
  },
  2: {
    titulo: "Día 02💗",
    imagen: "imagenespecial.jpg",
    mensaje: "<strong>En esta cartita</strong> <br>Quiero decirte algo que admiro de ti.<br> Admiro mucho de ti que eres un hombre muy trabajador, eres muy dedicado, y no te lo digo siempre pero sé que en parte lo haces para dame lo que me gusta,o quiero o si tengo algun antojo. Admito mucho tu dedicación para trabajar y salir adelante y valoro que el fruto de ese trabajo lo compartas conmigo . <br>Gracias por siempre consentirme y compartir el fruto de tu trabajo conmigo. Te Amo mucho✨<br>"
  },
  3: {
    titulo: "Día 03 ❄️",
    imagen: "imgdia3.jpg",
    mensaje: "<strong>Cualquier momento es bueno para pasarlo contigo...</strong><br>El recuerdo que más tengo presente de éste día es el sentimiento de felicidad que tenía de compartit contigo todo, desde que fuimos a cenar hasta que llegamos a la placita y nos tomamos fotos, no importa que estuviéramos haciendo o en Dónde, siempre era un buen momento para tomarnos una foto.<br><br>Ah y tambien que nos quedamos varados, ya no quiso funcionar el carro y unas personas ayudaron a empujarlo hahaha<br>Te extraño, ya quiero verte de nuevo✨<br>"
  },
  4: {
    titulo: "Día 04 💗",
    imagen: "imagdia4.jpg",
    enlace: "https://open.spotify.com/intl-es/track/1nULBrlzWatdcjA2ZctIMv?si=_9j3tukwTIyqWBE59DwIGg&utm_source=whatsapp&nd=1&dlsi=c0abf1116cf04ef2",
    mensaje: "<strong>Un pedacito de mi sentir en una canción para ti❤️</strong> <br>Hay muchas canciones que al escucharlas no puedo no pensar en ti, y esta es una de ellas...✨. <br> Da click en la imagen"
  },
  5: {
    titulo: "Día 05 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Ya casi puedes abirlo.✨"
  },
  6: {
    titulo: "Día 06 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Este regalito te está esperando a ti también.✨"
  },
  7: {
    titulo: "Día 07 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Mañana podrás ver esto.✨"
  },
  8: {
    titulo: "Día 08 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Aún no carga pero pronto lo podrás ver.✨"
  },
  9: {
    titulo: "Día 09 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Tampoco puedes abrir este, pero ya quiero que sea el día.✨"
  },
  10: {
    titulo: "Día 10 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Sólo espera a que llegue este día.✨"
  },
  11: {
    titulo: "Día 11 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Se paciente.✨"
  },
  12: {
    titulo: "Día 12 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Pronto podrás ves ésto.✨"
  },
  13: {
    titulo: "Día 13 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Ya avanzamos mucho pero este aún no puedes verlo.✨"
  },
  14: {
    titulo: "Día 14 💗",
    mensaje: "Estas muy cerca de ver esto.✨"
  },
  15: {
    titulo: "Día 15 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Ya casi, ya casi, yo también quiero que ya hayas visto todos.✨"
  },
  16: {
    titulo: "Día 16 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "No puedes verlo por el momento :c ✨"
  },
  17: {
    titulo: "Día 17 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Vaya que eres curioso, pero aún no es momento.✨"
  },
  18: {
    titulo: "Día 18 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Espera un poco... un poquito más....✨"
  },
  19: {
    titulo: "Día 19 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Te tengo algo muy especial.Hoy es tu día.🎁"
  },
  20: {
    titulo: "Día 20 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Falta muy poco para Navidad.✨"
  },
  21: {
    titulo: "Día 21 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Este mensaje también te espera a ti...✨"
  },
  22: {
    titulo: "Día 22 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Muy cerca de la navidad y de este mensaje también.✨"
  },
  23: {
    titulo: "Día 23 💗",
    imagen: "imagenespecial.jpg",
    mensaje: "Sólo falta uno, espero te hayan gustado.✨"
  },
  24: {
    titulo: "Día 24 🎄",
    imagen: "imagenespecial.jpg",
    mensaje: "Es vispera de Navidad, el último día del calendario, lo bueno siempre tarda... Te amo 💝 "
  }
};

function obtenerDiasAbiertos() {
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE_DIAS_ABIERTOS));
    return Array.isArray(guardados) ? guardados : [];
  } catch {
    return [];
  }
}

function guardarDiaAbierto(numero) {
  const abiertos = obtenerDiasAbiertos();
  if (!abiertos.includes(numero)) {
    abiertos.push(numero);
    localStorage.setItem(CLAVE_DIAS_ABIERTOS, JSON.stringify(abiertos));
  }
}

function marcarDiasAbiertos() {
  const abiertos = obtenerDiasAbiertos();
  dias.forEach((dia, index) => {
    const numero = index + 1;
    if (abiertos.includes(numero)) {
      dia.classList.add("abierto");
    }
  });
}

marcarDiasAbiertos();

dias.forEach((dia, index) => {
  dia.addEventListener("click", () => {
    const numero = index + 1;

    const contenido = contenidoDias[numero] || {
      titulo: `Día ${numero}`,
      imagen: "https://picsum.photos/600/400?random=99",
      mensaje: "Próximamente tendrás una sorpresa aquí 💖"
    };

   imagenCarta.addEventListener("click", () => {
  if (enlaceActual) {
    window.open(enlaceActual, "_blank", "noopener,noreferrer");
  }
});

    tituloCarta.textContent = contenido.titulo;
    imagenCarta.src = contenido.imagen;
    if (contenido.imagen) {
  imagenCarta.src = contenido.imagen;
  imagenCarta.style.display = "block";
  enlaceActual = contenido.enlace || "";
  imagenCarta.style.cursor = contenido.enlace ? "pointer" : "default";
} else {
  imagenCarta.style.display = "none";
  enlaceActual = "";
}
    mensaje.innerHTML = contenido.mensaje;

    modal.style.display = "flex";

    dia.classList.add("abierto");
    guardarDiaAbierto(numero);
  });
});

cerrar.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
