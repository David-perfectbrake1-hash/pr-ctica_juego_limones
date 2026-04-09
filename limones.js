let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

const ALTURA_SUELO = 40;
const MOVIMIENTO = 10;

const ALTURA_PERSONAJE = 80;
const ANCHO_PERSONAJE = 45;

let personajeX = canvas.width / 2 - ANCHO_PERSONAJE / 2;
let personajeY = canvas.height - (ALTURA_SUELO + ALTURA_PERSONAJE);

const ANCHO_LIMON = 25;
const ALTO_LIMON = 25;
let limonX = canvas.width / 2 - ANCHO_LIMON / 2;
let limonY = 15;

let puntaje = 0;
let vidas = 3;
let velocidadCaida = 200;
let intervalo;

function dibujarSuelo() {
  ctx.fillStyle = "green";
  ctx.fillRect(0, canvas.height - ALTURA_SUELO, canvas.width, ALTURA_SUELO);
}

function dibujarPersonaje() {
  ctx.fillStyle = "blue";
  ctx.fillRect(personajeX, personajeY, ANCHO_PERSONAJE, ALTURA_PERSONAJE);
}

function dibujarLimon() {
  ctx.fillStyle = "yellow";
  ctx.fillRect(limonX, limonY, ANCHO_LIMON, ALTO_LIMON);
}

function limonAleatorio() {
  limonX = aleatorio(0, canvas.width - ANCHO_LIMON);
  limonY = 15;
}

function dibujarEscena() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dibujarSuelo();
  dibujarPersonaje();
  dibujarLimon();
}

function iniciarJuego() {
  limonAleatorio();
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

  if (
    limonDerecha > personajeX &&
    limonX < personajeDerecha &&
    limonAbajo > personajeY &&
    limonY < personajeAbajo
  ) {
    limonAleatorio();
    detectarAtrapado();
  }
}

function movimientoIzquierda() {
  personajeX -= MOVIMIENTO;
  dibujarEscena();
}

function movimientoDerecha() {
  personajeX += MOVIMIENTO;
  dibujarEscena();
}

function movimientoLimon() {
  limonY += MOVIMIENTO;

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
