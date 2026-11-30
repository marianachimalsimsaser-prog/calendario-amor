const dias = document.querySelectorAll(".dia");

const modal = document.querySelector(".modal");
const cerrar = document.getElementById("cerrar");

const tituloCarta = document.getElementById("tituloCarta");
const imagenCarta = document.getElementById("imagenCarta");
const mensaje = document.getElementById("mensaje");

const CLAVE_DIAS_ABIERTOS = "calendarioAdvientoDiasAbiertos";

const contenidoDias = {

  1:{
    titulo:"Razón #1 💗",
    imagen:"imgdia1.jpg",
    mensaje:"Me encanta la forma en que haces que los días ordinarios se vuelvan especiales."
  },

  2:{
    titulo:"Razón #2 💗",
    imagen:"https://picsum.photos/600/400?random=2",
    mensaje:"Gracias por existir y por acompañarme cada día."
  },

  3:{
    titulo:"Razón #3 💗",
    imagen:"https://picsum.photos/600/400?random=3",
    mensaje:"Tu sonrisa es una de mis cosas favoritas."
  }

};

function obtenerDiasAbiertos(){
  try{
    const guardados = JSON.parse(localStorage.getItem(CLAVE_DIAS_ABIERTOS));
    return Array.isArray(guardados) ? guardados : [];
  }catch{
    return [];
  }
}

function guardarDiaAbierto(numero){
  const abiertos = obtenerDiasAbiertos();
  if(!abiertos.includes(numero)){
    abiertos.push(numero);
    localStorage.setItem(CLAVE_DIAS_ABIERTOS, JSON.stringify(abiertos));
  }
}

function marcarDiasAbiertos(){
  const abiertos = obtenerDiasAbiertos();
  dias.forEach((dia, index)=>{
    const numero = index + 1;
    if(abiertos.includes(numero)){
      dia.classList.add("abierto");
    }
  });
}

marcarDiasAbiertos();

dias.forEach((dia, index)=>{

  dia.addEventListener("click",()=>{

    const numero = index + 1;

    const contenido =
      contenidoDias[numero] || {
        titulo:`Día ${numero}`,
        imagen:"https://picsum.photos/600/400?random=99",
        mensaje:"Próximamente tendrás una sorpresa aquí 💖"
      };

    tituloCarta.textContent = contenido.titulo;
    imagenCarta.src = contenido.imagen;
    mensaje.textContent = contenido.mensaje;

    modal.style.display = "flex";

    dia.classList.add("abierto");
    guardarDiaAbierto(numero);

  });

});

cerrar.addEventListener("click",()=>{

  modal.style.display = "none";

});

modal.addEventListener("click",(e)=>{

  if(e.target === modal){

    modal.style.display = "none";

  }

});
