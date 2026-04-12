function aleatorio(min, max) {
  let numero = Math.random();
  let generarNumero = numero * (max - min) + min;
  let numeroAleatorio = parseInt(generarNumero);
  return numeroAleatorio;
}

function obtenerTexto(idSpan, valor) {
  let component = document.getElementById(idSpan);
  component.textContent = valor;
}

function dibujarRectangulo(x, y, ancho, alto, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, ancho, alto);
}
