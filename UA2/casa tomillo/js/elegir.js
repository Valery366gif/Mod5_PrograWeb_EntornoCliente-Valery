//  elegir.js  La tabla de cursos responde al mouse y al clic.
// Resalta la fila bajo el mouse y deja UNA SOLA fila seleccionada.


const calendario = document.getElementById("calendario");
const parrafo    = document.createElement("p");
parrafo.style.fontWeight = "600";
parrafo.style.color = "var(--verde)";
parrafo.style.marginTop = "16px";
calendario.append(parrafo);

const filas = document.querySelectorAll("#calendario tbody tr");

filas.forEach((fila) => {
  fila.addEventListener("mouseover", () => fila.classList.add("encima"));
  fila.addEventListener("mouseout",  () => fila.classList.remove("encima"));

  fila.addEventListener("click", () => {
    // Quitar seleccionada de TODAS
    filas.forEach((f) => f.classList.remove("seleccionada"));
    // Ponerla en la del clic
    fila.classList.add("seleccionada");

    const nivel  = fila.querySelector("th").textContent;
    const precio = fila.lastElementChild.textContent;
    parrafo.textContent = `Elegido: ${nivel} · ${precio}`;

    const cuantas = document.querySelectorAll("#calendario tbody tr.seleccionada").length;
    console.log(`filas seleccionadas: ${cuantas}`);
  });
});