// pendientes.js
const tareas   = document.querySelectorAll("#pendientes li");
const resumen  = document.getElementById("resumen");

function actualizarResumen() {
  const hechas = document.querySelectorAll("#pendientes li.hecha").length;
  const total  = tareas.length;
  resumen.textContent = `Hechas: ${hechas} de ${total}`;
}

tareas.forEach((li) => {
  li.addEventListener("click", () => {
    li.classList.toggle("hecha");
    actualizarResumen();
  });
});

actualizarResumen();