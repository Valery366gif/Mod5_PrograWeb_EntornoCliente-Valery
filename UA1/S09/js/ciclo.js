console.log("- Con ciclos -");
// ciclo.js — Versión con ciclos (es la referencia: no la cambie)

// 1. listar
for (let i = 0; i < cursos.length; i++) {
  console.log(`${i + 1}. ${cursos[i].nombre}`);
}

// 2. transformar
const conMatricula1 = [];
for (const c of cursos) {
  conMatricula1.push(c.precio + 10000);
}
console.log(`Con matrícula: ${conMatricula1.join(", ")}`);

// 3. filtrar
const iniciales1 = [];
for (const c of cursos) {
  if (c.nivel === "Inicial") {
    iniciales1.push(c.nombre);
  }
}
console.log(`Inicial: ${iniciales1.join(", ")}`);