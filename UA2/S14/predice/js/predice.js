//predice.js
const a   = document.getElementById("a");
const b   = document.getElementById("b");
const c   = document.getElementById("c");
const s   = document.getElementById("s");
const btn = document.getElementById("btn");

let clicks = 0;
btn.addEventListener("click", () => clicks++);

// 1) a.checked al cargar
console.log("1) a.checked inicial:", a.checked);            // true

// 2) después de marcar b
b.checked = true;
console.log("2) a.checked tras b.checked=true:", a.checked); // false

// 3) s.value y s.selectedIndex al cargar
console.log("3) s.value:", s.value, "· selectedIndex:", s.selectedIndex); // "x", 0

// 4) después de s.value = "z"
s.value = "z";
console.log("4) s.value:", s.value, "· selectedIndex:", s.selectedIndex); // "", -1

// 5) asignar c.checked desde JS NO dispara change
c.addEventListener("change", () => console.log("  → change disparado en c"));
c.checked = true;
console.log("5) c.checked:", c.checked, "(no se disparó change)");

// 6) btn.click() con btn.disabled → no dispara click
btn.click();
console.log("6) clicks tras btn.click():", clicks); // 0