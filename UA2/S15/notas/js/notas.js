// notas.js 
const CLAVE  = "notasRapidas";
const campo  = document.getElementById("nota");
const lista  = document.getElementById("lista");
const cuenta = document.getElementById("cuenta");

let notas = JSON.parse(localStorage.getItem(CLAVE)) || [];

function mostrar() {
  lista.innerHTML = "";
  notas.forEach((n) => {
    const li = document.createElement("li");
    li.textContent = `${n.texto}  ·  ${n.hora}`;
    lista.append(li);
  });
  cuenta.textContent = `Notas guardadas: ${notas.length}`;
}

function agregar() {
  const texto = campo.value.trim();
  if (texto === "") return;
  const hora = new Date().toLocaleTimeString();
  notas.push({ texto, hora });
  localStorage.setItem(CLAVE, JSON.stringify(notas));
  campo.value = "";
  mostrar();
}

function borrarTodo() {
  notas = [];
  localStorage.removeItem(CLAVE);
  mostrar();
}

document.getElementById("agregar").addEventListener("click", agregar);
document.getElementById("borrar").addEventListener("click", borrarTodo);

mostrar();