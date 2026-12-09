//teclas.js
document.addEventListener("DOMContentLoaded", () => {
  const parTecla    = document.getElementById("tecla");
  const parContador = document.getElementById("contador");
  let pulsadas = 0;

  document.addEventListener("keydown", (e) => {
    pulsadas++;
    parTecla.textContent    = `Tecla: ${e.key} · código: ${e.code}`;
    parContador.textContent = `Teclas pulsadas: ${pulsadas}`;
  });

  document.addEventListener("keyup", (e) => {
    console.log(`Se soltó la tecla: ${e.key}`);
  });
});