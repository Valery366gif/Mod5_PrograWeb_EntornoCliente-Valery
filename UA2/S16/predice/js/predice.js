// predice.js 
const v = [5, 12, 8, 3];

console.log("1)", v.find((x) => x > 6));                    // 12
console.log("2)", v.filter((x) => x > 6));                  // [12, 8]
console.log("3)", v.map((x) => x * 2));                     // [10, 24, 16, 6]
console.log("4)", v.reduce((s, x) => s + x, 0));            // 28
console.log("5)", v.find((x) => x > 20));                   // undefined
console.log("6)", v.slice().sort((a, b) => a - b));         // [3, 5, 8, 12]
console.log("7) v después de la 6:", v);                    // [5, 12, 8, 3] (no cambió)