// vista.js (fragmentos a reemplazar/agregar)

function mostrar() {
  const estado = document.getElementById("estado");
  const lleno  = grupoPan.personas >= grupoPan.capacidad;

  estado.textContent = `${grupoPan.nombre} · ${grupoPan.personas} de ${grupoPan.capacidad}`;
  estado.classList.toggle("grupo-abierto", !lleno);
  estado.classList.toggle("grupo-lleno",  lleno);
}

function error(mensaje) {
  const aviso = document.querySelector(".aviso-taller");
  if (!aviso) return;
  aviso.textContent = mensaje;
  aviso.classList.add("aviso-error");
}