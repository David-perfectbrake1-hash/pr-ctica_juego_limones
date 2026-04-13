
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

const ALTURA_SUELO = 30;
const MOVIMIENTO = 10;

const ALTURA_PERSONAJE = 80;
const ANCHO_PERSONAJE = 45;

let personajeX = canvas.width / 2 - ANCHO_PERSONAJE / 2;
let personajeY = canvas.height - (ALTURA_SUELO + ALTURA_PERSONAJE);

const ANCHO_LIMON = 25;
const ALTO_LIMON = 25;
let limonX = canvas.width / 2 - ANCHO_LIMON / 2;
let limonY = 15;

let limonX2 = canvas.width / 2 - ANCHO_LIMON / 2;
let limonY2 = 15;

let puntaje = 0;
let vidas = 3;
let velocidadCaida = 200;
let intervalo;

function dibujarSuelo() {
  dibujarRectangulo(
    0,
    canvas.height - ALTURA_SUELO,
    canvas.width,
    ALTURA_SUELO,
    "green",
  );
}

function dibujarPersonaje() {
  dibujarRectangulo(
    personajeX,
    personajeY,
    ANCHO_PERSONAJE,
    ALTURA_PERSONAJE,
    "blue",
  );
}

function dibujarLimon() {
  dibujarRectangulo(limonX, limonY, ANCHO_LIMON, ALTO_LIMON, "yellow");
}

function dibujarLimon2() {
  dibujarRectangulo(limonX2, limonY2, ANCHO_LIMON, ALTO_LIMON, "blue");
}

function limonAleatorio() {
  limonX = aleatorio(0, canvas.width - ANCHO_LIMON);
  limonY = 15;
}

function limonAleatorio2() {
  limonX2 = aleatorio(0, canvas.width - ANCHO_LIMON);
  limonY2 = -50;
}

function dibujarEscena() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dibujarSuelo();
  dibujarPersonaje();
  dibujarLimon();
  dibujarLimon2();
}

function iniciarJuego() {
  limonAleatorio();
  limonAleatorio2();
  dibujarEscena();
  intervalo = setInterval(movimientoLimon, velocidadCaida);
}

function reiniciarJuego() {
  clearInterval(intervalo);

  puntaje = 0;
  vidas = 3;
  velocidadCaida = 200;

  personajeX = canvas.width / 2 - ANCHO_PERSONAJE / 2;
  personajeY = canvas.height - (ALTURA_SUELO + ALTURA_PERSONAJE);

  limonAleatorio();
  limonAleatorio2();

  obtenerTexto("txtPuntaje", puntaje);
  obtenerTexto("txtVidas", vidas);

  dibujarEscena();
  intervalo = setInterval(movimientoLimon, velocidadCaida);
}

function colision() {
  let personajeDerecha = personajeX + ANCHO_PERSONAJE;
  let personajeAbajo = personajeY + ALTURA_PERSONAJE;

  let limonDerecha = limonX + ANCHO_LIMON;
  let limonAbajo = limonY + ALTO_LIMON;

  let limonDerecha2 = limonX2 + ANCHO_LIMON;
  let limonAbajo2 = limonY2 + ALTO_LIMON;

  if (
    limonDerecha2 > personajeX &&
    limonX2 < personajeDerecha &&
    limonAbajo2 > personajeY &&
    limonY2 < personajeAbajo
  ) {
    limonAleatorio2();
    detectarAtrapado();
    vidas += 1;
    obtenerTexto("txtVidas", vidas);
  }

  if (
    limonDerecha > personajeX &&
    limonX < personajeDerecha &&
    limonAbajo > personajeY &&
    limonY < personajeAbajo
  ) {
    limonAleatorio();
    detectarAtrapado();
    vidas += 1;
    obtenerTexto("txtVidas", vidas);
  }
}

function movimientoIzquierda() {
  personajeX -= MOVIMIENTO;
  dibujarEscena();
  regresarPersonajeIzquierda();
}

function movimientoDerecha() {
  personajeX += MOVIMIENTO;
  dibujarEscena();
  regresarPersonajeDerecha();
}

function movimientoLimon() {
  limonY += MOVIMIENTO;
  limonY2 += MOVIMIENTO;

  detectarPiso();
  colision();
  dibujarEscena();
}

function detectarPiso() {
  if (limonY + ALTO_LIMON > canvas.height - ALTURA_SUELO) {
    vidas -= 1;
    limonAleatorio();
    obtenerTexto("txtVidas", vidas);
    if (vidas === 0) {
      alert("Game Over 😭");
      clearInterval(intervalo);
    }
  }

  if (limonY2 + ALTO_LIMON > canvas.height - ALTURA_SUELO) {
    vidas -= 1;
    limonAleatorio2();
    obtenerTexto("txtVidas", vidas);
    if (vidas === 0) {
      alert("Game Over 😭");
      clearInterval(intervalo);
    }
  }
}

function detectarAtrapado() {
  puntaje += 1;
  obtenerTexto("txtPuntaje", puntaje);

  if (puntaje === 3) {
    velocidadCaida -= 50;
    reiniciarIntervalo();
  }
  if (puntaje === 6) {
    velocidadCaida -= 50;
    reiniciarIntervalo();
  }
  if (puntaje === 10) {
    alert("Los Atrapaste, ahora haz Limonadas 🏆");
    clearInterval(intervalo);
  }
}

function reiniciarIntervalo() {
  clearInterval(intervalo);
  intervalo = setInterval(movimientoLimon, velocidadCaida);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "a") {
    movimientoIzquierda();
  }

  if (event.key === "d") {
    movimientoDerecha();
  }
});

function regresarPersonajeIzquierda() {
  if (personajeX - ANCHO_PERSONAJE < 0) {
    personajeX = canvas.width;
  }
  if (personajeX > canvas.width) {
    personajeX = -ANCHO_PERSONAJE;
  }
}

function regresarPersonajeDerecha() {
  if (personajeX > canvas.width) {
    personajeX = 0;
  }
  if (personajeX > 0) {
    personajeX = personajeX;
  }
}
