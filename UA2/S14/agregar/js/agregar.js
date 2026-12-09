// agregar.js
const campo  = document.getElementById("idea");
const boton  = document.getElementById("agregar");
const lista  = document.getElementById("ideas");

function revisarBoton() {
  boton.disabled = campo.value.trim() === "";
}

function agregar() {
  const texto = campo.value.trim();
  if (texto === "") return;
  const li = document.createElement("li");
  li.textContent = texto;
  lista.append(li);
  campo.value = "";
  revisarBoton();
}

campo.addEventListener("input", revisarBoton);
boton.addEventListener("click", agregar);