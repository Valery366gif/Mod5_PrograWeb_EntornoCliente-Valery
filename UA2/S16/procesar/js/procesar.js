// procesar.js
const reservasDia = [
  { cliente: "Ana",   servicio: "retrato",   precio:  45000, pagada: true  },
  { cliente: "Luis",  servicio: "producto",  precio:  30000, pagada: false },
  { cliente: "Carla", servicio: "evento",    precio: 120000, pagada: true  },
  { cliente: "Marco", servicio: "retrato",   precio:  65000, pagada: false },
  { cliente: "Sofía", servicio: "producto",  precio:  30000, pagada: true  },
];

// 1) ¿Cuánto suman todas?
const total = reservasDia.reduce((s, r) => s + r.precio, 0);
console.log(`1. Total: ${total}`);

// 2) ¿Quiénes faltan por pagar?
const sinPagar = reservasDia.filter((r) => !r.pagada).map((r) => r.cliente);
console.log(`2. Sin pagar: ${sinPagar.join(", ")}`);

// 3) ¿Quién reservó un evento?
const evento = reservasDia.find((r) => r.servicio === "evento");
console.log(`3. Evento: ${evento.cliente}`);

// 4) ¿Cuál es la más cara?
const masCara = reservasDia.reduce((max, r) => r.precio > max.precio ? r : max);
console.log(`4. Más cara: ${masCara.cliente} (${masCara.precio})`);

// 5) ¿Cuántos retratos hay?
const retratos = reservasDia.filter((r) => r.servicio === "retrato").length;
console.log(`5. Retratos: ${retratos}`);