let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

const ALUTRA_SUELO = 40;

const ALTURA_PERSONAJE = 80;
const ANCHO_PERSONAJE = 45;

ctx.fillStyle = "green";
ctx.fillRect(0, canvas.height - ALUTRA_SUELO, canvas.width, 40);

function iniciarJuego() {
  dibujarPersonaje();
}

function dibujarPersonaje() {
  ctx.fillStyle = "blue";
  ctx.fillRect(
    canvas.width / 2 - ANCHO_PERSONAJE / 2,
    canvas.height - (ALUTRA_SUELO + ALTURA_PERSONAJE),
    ANCHO_PERSONAJE,
    ALTURA_PERSONAJE,
  );
}
