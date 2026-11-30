console.log("- Con callbacks -");

// 1. listar con forEach
cursos.forEach((c, i) => {
  console.log(`${i + 1}. ${c.nombre}`);
});

// 2. transformar con map
const conMatricula2 = cursos.map((c) => c.precio + 10000);
console.log(`Con matrícula: ${conMatricula2.join(", ")}`);

// 3. filtrar y transformar con filter + map
const iniciales2 = cursos
  .filter((c) => c.nivel === "Inicial")
  .map((c) => c.nombre);
console.log(`Inicial: ${iniciales2.join(", ")}`);