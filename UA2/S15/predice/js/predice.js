// predice.js 
const o = { a: 1, b: "dos" };

// 1)
console.log("1)", JSON.stringify({ a: 1, b: "dos" }));
// → '{"a":1,"b":"dos"}'

// 2)
console.log("2) typeof:", typeof JSON.stringify(o));
// → "string"

// 3)
console.log("3)", JSON.parse('{"x": 5}').x + 1);
// → 6

// Preparar para las siguientes
localStorage.setItem("n", "7");

// 4) getItem devuelve TEXTO → "7" + 1 concatena
console.log("4)", localStorage.getItem("n") + 1);
// → "71"

// 5) Number convierte antes de sumar
console.log("5)", Number(localStorage.getItem("n")) + 1);
// → 8

// 6) clave inexistente → null
console.log("6)", localStorage.getItem("nada"));
// → null

// 7) vector mixto
console.log("7)", JSON.stringify([1, "a", true]));
// → '[1,"a",true]'