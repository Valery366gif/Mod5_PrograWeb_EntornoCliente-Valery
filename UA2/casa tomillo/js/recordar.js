// recordar.js El formulario recuerda nombre y correo aunque se recargue.


const campoNombre  = document.getElementById("nombre");
const campoCorreo  = document.getElementById("correo");
const CLAVE        = "datosContacto";

// Al cargar: restaurar
const guardado = localStorage.getItem(CLAVE);
if (guardado !== null) {
  const datos = JSON.parse(guardado);
  if (datos.nombre)  campoNombre.value = datos.nombre;
  if (datos.correo)  campoCorreo.value = datos.correo;
}

// Cada vez que el usuario escribe: guardar ambos como UN objeto
function guardar() {
  const datos = {
    nombre: campoNombre.value,
    correo: campoCorreo.value
  };
  localStorage.setItem(CLAVE, JSON.stringify(datos));
}

campoNombre.addEventListener("input", guardar);
campoCorreo.addEventListener("input", guardar);