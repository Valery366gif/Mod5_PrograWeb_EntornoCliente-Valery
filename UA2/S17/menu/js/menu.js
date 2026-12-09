// menu.js fetch + métodos de vectores + localStorage recuerda el filtro.


const tipo    = document.getElementById("tipo");
const lista   = document.getElementById("lista");
const resumen = document.getElementById("resumen");
let productos = [];

// Si se guardó un filtro antes, el select empieza con ese valor
const filtroGuardado = localStorage.getItem("s17.filtro");
if (filtroGuardado !== null) tipo.value = filtroGuardado;

function mostrar() {
  const elegidos = productos
    .filter((p) => p.hay)
    .filter((p) => tipo.value === "todos" || p.tipo === tipo.value)
    .sort((a, b) => a.precio - b.precio);

  lista.innerHTML = "";
  elegidos.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = `${p.nombre} · ₡${p.precio}`;
    lista.append(li);
  });

  const total = elegidos.reduce((s, p) => s + p.precio, 0);
  resumen.textContent = `${elegidos.length} productos · total ₡${total}`;
}

fetch("data/menu.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    productos = datos.productos;
    console.log(`${datos.cafeteria}: ${productos.length} productos`);
    mostrar();
  });

tipo.addEventListener("change", () => {
  localStorage.setItem("s17.filtro", tipo.value);
  mostrar();
});