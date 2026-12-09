// predice.js
const c = document.getElementById("caja");

// 1) color viene del <style>, no de style inline
console.log("1) c.style.color:", JSON.stringify(c.style.color));          // ""

// 2) después de asignar
c.style.color = "red";
console.log("2) c.style.color:", c.style.color);                          // "red"

// 3) toggle cuando no la tiene → la agrega
c.classList.toggle("activa");
console.log("3) classList:", c.className);                                // "caja activa"

// 4) ¿la tiene?
console.log("4) contains('activa'):", c.classList.contains("activa"));    // true

// 5) toggle otra vez → la quita
c.classList.toggle("activa");
console.log("5) classList:", c.className);                                // "caja"

// 6) add("x") dos veces no duplica
c.classList.add("x");
c.classList.add("x");
console.log("6) className:", c.className);                                // "caja x"

// 7) display:none NO quita el nodo del DOM
c.style.display = "none";
console.log("7) body.children.length:", document.body.children.length);   // 1