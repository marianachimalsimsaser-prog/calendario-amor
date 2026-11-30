*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

body{
    background:#f3f0ea;
    font-family:Georgia, serif;
    min-height:100vh;
}

.contenedor{
    width:100%;
    max-width:1200px;
    margin:auto;
    padding:20px;
}

h1{
    text-align:center;
    color:#274c46;
    margin-bottom:30px;
    font-size:2rem;
}

.calendario{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:15px;
}

.dia{
    position:relative;
    aspect-ratio:1;
    display:flex;
    justify-content:center;
    align-items:center;
    cursor:pointer;
    border:1px solid #d6d0c5;
    transition:.3s;
}

.dia:hover{
    transform:translateY(-5px);
}

.dia::after{
    content:"";
    position:absolute;
    top:0;
    right:0;
    width:25px;
    height:25px;
    background:#f3f0ea;
    clip-path:polygon(100% 0,0 0,100% 100%);
}

.dia span{
    font-size:4rem;
}

.beige{
    background:#efe8d5;
    color:#274c46;
}

.verde{
    background:#dce6d8;
    color:#274c46;
}

.rojo{
    background:#b53b46;
    color:white;
}

footer{
    text-align:center;
    margin-top:30px;
    color:#b53b46;
    font-style:italic;
    font-size:1.1rem;
}

/* MODAL */

.modal{
    position:fixed;
    inset:0;
    background:rgba(0,0,0,.60);
    display:none;
    justify-content:center;
    align-items:center;
    padding:20px;
    z-index:999;
}

.carta{
    background:white;
    width:100%;
    max-width:600px;
    padding:35px;
    border-radius:20px;
    position:relative;
}

#cerrar{
    position:absolute;
    top:15px;
    right:15px;

    width:40px;
    height:40px;

    border:none;
    border-radius:50%;

    background:#b53b46;
    color:white;

    cursor:pointer;
    font-size:1.2rem;
}

#cerrar:hover{
    background:#8e2d37;
}

#tituloCarta{
    text-align:center;
    color:#274c46;
    margin-bottom:20px;
}

#imagenCarta{
    width:100%;
    border-radius:15px;
    margin-bottom:20px;
    max-height:350px;
    object-fit:cover;
}

#mensaje{
    text-align:center;
    line-height:1.8;
    color:#274c46;
}

/* RESPONSIVE */

@media(max-width:480px){

    h1{
        font-size:1.5rem;
    }

    .dia span{
        font-size:2.5rem;
    }

    .carta{
        padding:25px;
    }

}

.dia.abierto{
    opacity:0.72;
    box-shadow:inset 0 0 0 2px rgba(39,76,70,0.35);
}

.dia.abierto span::after{
    content:" ✓";
    font-size:1.3rem;
    vertical-align:middle;
}
