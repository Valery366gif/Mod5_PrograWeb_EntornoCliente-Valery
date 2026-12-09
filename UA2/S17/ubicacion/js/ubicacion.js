//  ubicacion.js Geolocalización guardada en localStorage (S15 + S16)./

const estado = document.getElementById("estado");
const CLAVE  = "s17.ubicacion";

function mostrar(dato) {
  estado.textContent =
    `Última ubicación: ${dato.lat}, ${dato.lng}` +
    ` (guardada a las ${dato.hora})`;
}

// Al cargar: si hay una ubicación guardada, se muestra
const texto = localStorage.getItem(CLAVE);
if (texto !== null) {
  mostrar(JSON.parse(texto));
  console.log("Ubicación recuperada de localStorage");
}

document.getElementById("guardar").addEventListener("click", () => {
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const dato = {
        lat:  Number(pos.coords.latitude.toFixed(4)),
        lng:  Number(pos.coords.longitude.toFixed(4)),
        hora: new Date().toLocaleTimeString("es-CR")
      };
      localStorage.setItem(CLAVE, JSON.stringify(dato));
      mostrar(dato);
      console.log(`Guardado: ${localStorage.getItem(CLAVE)}`);
    },
    (problema) => {
      estado.textContent = `No se pudo: ${problema.message}`;
    }
  );
});

document.getElementById("olvidar").addEventListener("click", () => {
  localStorage.removeItem(CLAVE);
  estado.textContent = "Sin ubicación guardada.";
  console.log(`Después de olvidar: ${localStorage.getItem(CLAVE)}`);
});