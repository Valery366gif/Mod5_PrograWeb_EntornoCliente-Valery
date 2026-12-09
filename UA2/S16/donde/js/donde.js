// donde.js 
const boton    = document.getElementById("ubicar");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", () => {
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = Number(pos.coords.latitude.toFixed(4));
      const lng = Number(pos.coords.longitude.toFixed(4));
      const enlace = document.createElement("a");
      enlace.href = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}`;
      enlace.target = "_blank";
      enlace.textContent = `Ver ${lat},${lng} en el mapa`;
      resultado.textContent = "";
      resultado.append(enlace);
    },
    (problema) => {
      resultado.textContent = `Sin ubicación: ${problema.message}`;
    }
  );
});