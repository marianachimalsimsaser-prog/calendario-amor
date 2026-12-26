const dias = document.querySelectorAll(".dia");

const modal = document.querySelector(".modal");
const cerrar = document.getElementById("cerrar");

const tituloCarta = document.getElementById("tituloCarta");
const imagenCarta = document.getElementById("imagenCarta");
const videoCarta = document.getElementById("videoCarta");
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
    mensaje: "<strong>En esta cartita</strong> <br>Quiero decirte algo que admiro de ti.<br> Admiro mucho de ti que eres un hombre muy trabajador, eres muy dedicado, y no te lo digo siempre pero sé que en parte lo haces para darme lo que me gusta o quiero, o si tengo algún antojo. Admiro mucho tu dedicación para trabajar y salir adelante y valoro que el fruto de ese trabajo lo compartas conmigo. <br>Gracias por siempre consentirme y compartir el fruto de tu trabajo conmigo. Te Amo mucho✨<br>"
  },
  3: {
    titulo: "Día 03 ❄️",
    imagen: "imagdia3.jpg",
    mensaje: "<strong>Cualquier momento es bueno para pasarlo contigo...</strong><br>El recuerdo que más tengo presente de este día es el sentimiento de felicidad que tenía de compartir contigo todo, desde que fuimos a cenar hasta que llegamos a la placita y nos tomamos fotos, no importa que estuviéramos haciendo o en dónde, siempre era un buen momento para tomarnos una foto.<br><br>Ah y también que nos quedamos varados, ya no quiso funcionar el carro y unas personas ayudaron a empujarlo hahaha<br>Te extraño, ya quiero verte de nuevo✨<br>"
  },
  4: {
    titulo: "Día 04 💗",
    imagen: "imagdia4.jpg",
    enlace: "https://open.spotify.com/track/2VhJ4nrPorAbySEgO4V0BS?si=j127tdWBQbe-KGk4X2Bmkw&utm_source=copy-link",
    mensaje: "<strong>Un pedacito de mi sentir en una canción para ti❤️</strong> <br>Hay muchas canciones que al escucharlas no puedo no pensar en ti, y esta es una de ellas...✨. <br><strong>Soñé- Zoe</strong> <br>- Da click en la imagen"
  },
  5: {
    titulo: "Día 05 💗",
    video: "videodia5.mp4",
    mensaje: "<strong>Esto es un recordatorio de que...</strong><br>Eres el mejor novio. Me encantas.✨"
  },
  6: {
    titulo: "Día 06 💗",
    imagen: "imagdia6.jpg",
    mensaje: "Recuerdo bien este día... y si no mal recuerdo fue también la primera vez que bailamos juntos. Y lo haremos hasta siempre mi amor.❤️"
  },
  7: {
    titulo: "Día 07 💗",
    imagen: "imagdia7.jpg",
    mensaje: "<strong>Un momento para recordar</strong><br>Si pudiera volver a un momento contigo, elegiría… la madrugada del 16 de Septiembre del 2023 cuando nos dimos nuestro primer beso, por que tenía ya tiempo que sentía mucho por ti y no soy de las personas que no dicen lo que piensan y sienten así que fue muy bonito cuando nos besamos por primera vez, solo confirme lo que ya sabía… que me encantas…. Te amo❤️✨"
  },
 8: {
    titulo: "Día 08 💗",
    imagen: "imagdia8.jpg",
    enlace: "https://open.spotify.com/track/3b1IQflSLrgzYQPGFzI9cl?si=8Q2dgBgXQuiokToOTtsbNw&utm_source=copy-link",
    mensaje: "<strong>Es por ti✨</strong> <br> Esta canción definitivamente es de mi para ti."
  },
9: {
    titulo: "Día 09 💗",
    video: "videodia9.mp4",
    mensaje: "<strong>Te acuerdas de éste día?👀</strong><br>Uno de nuestros tantos recuerdos bailando.✨"
  },
  10: {
    titulo: "Día 10 💗",
    imagen: "imagdia10.jpg",
    mensaje: "Este día casi nos dabamos nuestro primer besito😘✨"
  },
   11: {
    titulo: "Día 11 💗",
    video: "videodia11.mp4",
    mensaje: "Mi amor, ésta fue la primera vez que salimos después de mucho tiempo (21/05/2021), y apartir de ese día no dejamos de vernos.Nunca me hubiera imaginado que 5 años después estaríamos juntos y que seríamos muy felices, con refrigerador y estufa ya HAHAHAHA Te amo muchísimo✨"
  },
 12: {
    titulo: "Día 12 💗",
    imagen: "imagdia13.jpg",
   enlace: "https://open.spotify.com/intl-es/track/6p3yxt0uJJshAS3CT0znQg?si=7b3b5413fa5d485f",
    mensaje: "Esta canción tengo tiempo que al escucharla me recuerda a ti. Te amo muchísimo.✨"
  },
  13: {
    titulo: "Día 13 💗",
    video: "videodia14.mp4",
    mensaje: "Mi amor gracias por siempre seguirme en lo que quiero hacer aunque a veces no quieras, eres el mejor. Me encanta hacer todo contigo ✨"
  },
  14: {
    titulo: "Día 14 💗",
    imagen: "imagdia12.jpg",
    mensaje: "Mi amor, desde siempre haz sido mi lugar, gracias por acompañarme todo este tiempo, espero vivir mucho años, y todos esos vivirlos feliz contigo.✨"
  },
  15: {
    titulo: "Día 15 💗",
    imagen: "imagdia15.jpg",
    enlace:"https://www.youtube.com/watch?v=QT7PzW70Nhs&list=RDQT7PzW70Nhs&start_radio=1",
    mensaje: "Esta es una canción de una de mis bandas favoritas, y como <strong>tu eres mi persona favorita ésta canción es para ti. Te amo mucho.✨</strong><br>Da click en la imagen"
  },
  16: {
    titulo: "Día 16 💗",
    imagen: "imagdia16.jpg",
    mensaje: "Me encanta pasar mi tiempo contigo... No importa si solo nos vemos, si vamos a comprar algo, si cenamos o comemos juntos, si te acompaño o me acompañas a algún lugar... mi lugar favorito eres tú✨."
  },
  17: {
    titulo: "Día 17 💗",
    imagen: "imagdia17.jpg",
    mensaje: "Amor, ya casi es Navidad, y ya quiero que estemos juntos en vacaciones más tiempo. Pd:Hoy cuando yo te diga la frase: -Es que te caigo bien- si me respondes: -Es que es verdad-, te daré algo que tengo para ti✨"
  },
  18: {
    titulo: "Día 18 💗",
    imagen: "imagdia18.jpg",
    mensaje: "Mi amor, cada día que hago para este calendario me recuerda a todas las vivencias y cosas que he pasado contigo, y todos los recuerdos me hacen muy feliz, Te Amo Muchísimo✨"
  },
  19: {
    titulo: "Día 19 💗",
    imagen: "imagdia19.jpg",
    mensaje: "Mi Amor, hoy celebro tu vida, y soy muy feliz por que la compartas conmigo, te deseo que se cumpla todo lo que tu corazón anhela. Te amo Mucho. <br>Pd:Tal vez te encuentres con algo al bajar🎁"
  },
  20: {
    titulo: "Día 20 💗",
    imagen: "imagdia20.jpg",
    mensaje: "Amor desde que te conocí, sabía que eras lo mejor que me había pasado, no se exacatamente la hora en la que nos tomamos esta foto pero tiene ya mas de 12 años, y es poco para el tiempo que quiero estar contigo, no veo mi vida sin ti.✨"
  },
  21: {
    titulo: "Día 21 💗",
    video: "videodia21.mp4",
    mensaje: "Pensaba que las cosas que se hacían por amor era de locos, y nunca antes pedia nada por que sentía que no lo merecía, ahora tu me haces sentir que lo merezco y tengo todo contigo, <br> Me encanta reírme contigo,... <br>Me encanta dormir contigo... <br>Me encanta hacerlo contigo... <br>Me encanta bailar contigo...<br>Me encanta vivir mi vida y compartirla contigo✨"
  },
  22: {
    titulo: "Día 22 💗",
    imagen: "videodia22.jpg",
    enlace:"https://www.youtube.com/watch?v=1qNOR6lMnKc&list=RD1qNOR6lMnKc&start_radio=1",
    mensaje: "Esta canción la deje al final por que es MUY especial. <br>Esta canción desde mucho antes de que supieras que estaba enamorada de ti la escuchaba y pensaba en nosotros y éste es un buen momento para enviartela.✨"
  },
  23: {
    titulo: "Día 23 💗",
    imagen: "imagdia23.jpg",
    mensaje: "No podía faltar una de mis fotos favoritas. <br>Y ese día también es de mis favoritos, recuerdo que bailamos solos, y fue la primera vez que dormimos juntos❤️. Obvio que quería lanzarme a ti ese día y besarte... pero todo siempre llega a su momento, y llegó nuestro momento y estamos juntos✨"
  },
  24: {
    titulo: "Día 24 🎄",
    video:"videodia24.mp4",
    mensaje: "Feliz Navidad Mi Amor🎄✨... <br>Aquí termina el calendario amor, espero te haya gustado, ya que es Navidad deseo que Dios te conceda todo lo que necesitas para ser feliz, que tengas un 2027 próspero de todo lo que tu corazón anhela y que cumplas lo que te propongas este próximo nuevo año, mi deseo es seguir siendo feliz contigo y hacerte feliz a ti. <br><strong>Te amo Muchísimo❤️</strong> "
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

imagenCarta.addEventListener("click", () => {
  if (enlaceActual) {
    window.open(enlaceActual, "_blank", "noopener,noreferrer");
  }
});

dias.forEach((dia, index) => {
  dia.addEventListener("click", () => {
    const numero = index + 1;

    const contenido = contenidoDias[numero] || {
      titulo: `Día ${numero}`,
      imagen: "https://picsum.photos/600/400?random=99",
      mensaje: "Próximamente tendrás una sorpresa aquí 💖"
    };

    tituloCarta.textContent = contenido.titulo;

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

    if (contenido.video) {
      videoCarta.src = contenido.video;
      videoCarta.style.display = "block";
    } else {
      videoCarta.pause();
      videoCarta.removeAttribute("src");
      videoCarta.style.display = "none";
    }

    modal.style.display = "flex";

    dia.classList.add("abierto");
    guardarDiaAbierto(numero);
  });
});

function cerrarModal() {
  modal.style.display = "none";
  if (videoCarta) {
    videoCarta.pause();
  }
}

cerrar.addEventListener("click", cerrarModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    cerrarModal();
  }
});
