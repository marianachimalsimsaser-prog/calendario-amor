const dias = document.querySelectorAll(".dia");

const modal = document.querySelector(".modal");
const cerrar = document.getElementById("cerrar");

const tituloCarta = document.getElementById("tituloCarta");
const imagenCarta = document.getElementById("imagenCarta");
const mensaje = document.getElementById("mensaje");

const CLAVE_DIAS_ABIERTOS = "calendarioAdvientoDiasAbiertos";

const contenidoDias = {
  1: {
    titulo: "Día 01 💗",
    imagen: "imgdia1.jpg",
    mensaje: "Escribe aquí el mensaje del día 1."
  },
  2: {
    titulo: "Día 02 💗",
    imagen: "https://picsum.photos/600/400?random=2",
    mensaje: "Escribe aquí el mensaje del día 2."
  },
  3: {
    titulo: "Día 03 💗",
    imagen: "https://picsum.photos/600/400?random=3",
    mensaje: "Escribe aquí el mensaje del día 3."
  },
  4: {
    titulo: "Día 04 💗",
    imagen: "https://picsum.photos/600/400?random=4",
    mensaje: "Escribe aquí el mensaje del día 4."
  },
  5: {
    titulo: "Día 05 💗",
    imagen: "https://picsum.photos/600/400?random=5",
    mensaje: "Escribe aquí el mensaje del día 5."
  },
  6: {
    titulo: "Día 06 💗",
    imagen: "https://picsum.photos/600/400?random=6",
    mensaje: "Escribe aquí el mensaje del día 6."
  },
  7: {
    titulo: "Día 07 💗",
    imagen: "https://picsum.photos/600/400?random=7",
    mensaje: "Escribe aquí el mensaje del día 7."
  },
  8: {
    titulo: "Día 08 💗",
    imagen: "https://picsum.photos/600/400?random=8",
    mensaje: "Escribe aquí el mensaje del día 8."
  },
  9: {
    titulo: "Día 09 💗",
    imagen: "https://picsum.photos/600/400?random=9",
    mensaje: "Escribe aquí el mensaje del día 9."
  },
  10: {
    titulo: "Día 10 💗",
    imagen: "https://picsum.photos/600/400?random=10",
    mensaje: "Escribe aquí el mensaje del día 10."
  },
  11: {
    titulo: "Día 11 💗",
    imagen: "https://picsum.photos/600/400?random=11",
    mensaje: "Escribe aquí el mensaje del día 11."
  },
  12: {
    titulo: "Día 12 💗",
    imagen: "https://picsum.photos/600/400?random=12",
    mensaje: "Escribe aquí el mensaje del día 12."
  },
  13: {
    titulo: "Día 13 💗",
    imagen: "https://picsum.photos/600/400?random=13",
    mensaje: "Escribe aquí el mensaje del día 13."
  },
  14: {
    titulo: "Día 14 💗",
    imagen: "https://picsum.photos/600/400?random=14",
    mensaje: "Escribe aquí el mensaje del día 14."
  },
  15: {
    titulo: "Día 15 💗",
    imagen: "https://picsum.photos/600/400?random=15",
    mensaje: "Escribe aquí el mensaje del día 15."
  },
  16: {
    titulo: "Día 16 💗",
    imagen: "https://picsum.photos/600/400?random=16",
    mensaje: "Escribe aquí el mensaje del día 16."
  },
  17: {
    titulo: "Día 17 💗",
    imagen: "https://picsum.photos/600/400?random=17",
    mensaje: "Escribe aquí el mensaje del día 17."
  },
  18: {
    titulo: "Día 18 💗",
    imagen: "https://picsum.photos/600/400?random=18",
    mensaje: "Escribe aquí el mensaje del día 18."
  },
  19: {
    titulo: "Día 19 💗",
    imagen: "https://picsum.photos/600/400?random=19",
    mensaje: "Escribe aquí el mensaje del día 19."
  },
  20: {
    titulo: "Día 20 💗",
    imagen: "https://picsum.photos/600/400?random=20",
    mensaje: "Escribe aquí el mensaje del día 20."
  },
  21: {
    titulo: "Día 21 💗",
    imagen: "https://picsum.photos/600/400?random=21",
    mensaje: "Escribe aquí el mensaje del día 21."
  },
  22: {
    titulo: "Día 22 💗",
    imagen: "https://picsum.photos/600/400?random=22",
    mensaje: "Escribe aquí el mensaje del día 22."
  },
  23: {
    titulo: "Día 23 💗",
    imagen: "https://picsum.photos/600/400?random=23",
    mensaje: "Escribe aquí el mensaje del día 23."
  },
  24: {
    titulo: "Día 24 💗",
    imagen: "https://picsum.photos/600/400?random=24",
    mensaje: "Escribe aquí el mensaje del día 24."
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

    tituloCarta.textContent = contenido.titulo;
    imagenCarta.src = contenido.imagen;
    mensaje.textContent = contenido.mensaje;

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
