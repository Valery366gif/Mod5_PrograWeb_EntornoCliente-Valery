const economicos = talleres.filter((taller) => taller.precio < 75000);

economicos.forEach((taller) => {
  console.log(`${taller.nombre}: ${enColones(taller.precio)}`);
});

console.log(`Económicos: ${economicos.length}`);

const preciosConMatricula = talleres.map((taller) => conMatricula(taller.precio));
console.log(`Con matrícula: ${preciosConMatricula.join(", ")}`);