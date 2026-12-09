//estados.js 1) Cocina de la casa → deshabilita "formación previa", 2) Resumen en vivo: taller · cupos · nivel, 3) Botón Enviar solo con la casilla marcada


// Referencias
const selectTaller  = document.getElementById("taller");
const campoCupos    = document.getElementById("cupoCampo");
const radiosNivel   = document.querySelectorAll("input[name='nivel']");
const radioPrevia   = document.getElementById("previa");
const resumen       = document.createElement("p");
const form          = document.getElementById("form");
const casillaAcepto = document.getElementById("acepto");
const botonEnviar   = form.querySelector("button[type='submit']");

// Objeto con los textos de cada nivel (para el resumen)
const textosNivel = {
  "ninguno":  "sin nivel",
  "basico":   "nivel básico",
  "previa":   "formación previa"
};

// Ejercicio 2: párrafo de resumen 
resumen.className = "resumen-cupo";
// Lo insertamos justo después del grupo de radios
const grupoRadios = radiosNivel[0].closest(".grupo-opciones") 
                 || radiosNivel[0].parentElement;
grupoRadios.parentElement.insertBefore(resumen, grupoRadios.nextSibling);

//Ejercicio 1: revisarNivel 
function revisarNivel() {
  const esCocina = selectTaller.value === "cocina";
  if (esCocina) {
    radioPrevia.disabled = true;
    radioPrevia.checked  = false;   // se desmarca si estaba marcado
  } else {
    radioPrevia.disabled = false;
  }
}

// Ejercicio 2: nivelElegido + actualizarResumen
function nivelElegido() {
  for (const r of radiosNivel) {
    if (r.checked) return textosNivel[r.value];
  }
  return textosNivel["ninguno"];
}

function actualizarResumen() {
  const tallerTexto = selectTaller.selectedOptions[0].textContent;
  const cupos       = Number(campoCupos.value) || 0;

  if (!selectTaller.value) {
    resumen.textContent = "Elija un taller para ver el resumen.";
    return;
  }
  resumen.textContent = `${tallerTexto} · ${cupos} cupo${cupos === 1 ? "" : "s"} · ${nivelElegido()}`;
}

// Ejercicio 3: actualizarEnvioCT 
function actualizarEnvioCT() {
  botonEnviar.disabled = !casillaAcepto.checked;
}

//Eventos 
selectTaller.addEventListener("change", () => {
  revisarNivel();
  actualizarResumen();
});

campoCupos.addEventListener("input", actualizarResumen);

radiosNivel.forEach(r => r.addEventListener("change", actualizarResumen));

casillaAcepto.addEventListener("change", actualizarEnvioCT);

form.addEventListener("reset", () => {
  // Al limpiar: radio vuelve a disponible y botón se apaga
  radioPrevia.disabled = false;
  resumen.textContent  = "Elija un taller para ver el resumen.";
  actualizarEnvioCT();
});

//  Estado inicial al cargar
revisarNivel();
actualizarResumen();
actualizarEnvioCT();