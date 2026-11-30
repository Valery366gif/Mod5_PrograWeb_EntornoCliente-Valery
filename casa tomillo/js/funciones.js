function enColones(monto) {
  return monto.toLocaleString("es-CR");
}

const conMatricula = (monto) => monto + 10000;

function costoGrupo(monto, cantidad) {
  if (typeof cantidad !== "number" || isNaN(cantidad) || cantidad < 1 || cantidad > 8) {
    return "Cantidad inválida";
  }

  let costo = conMatricula(monto) * cantidad;

  if (cantidad >= 3) {
    costo = costo * 0.9;
  }

  return enColones(Math.round(costo));
}

console.log(enColones(95000));
console.log(conMatricula(68000));
console.log(costoGrupo(68000, 2));
console.log(costoGrupo(95000, 3));
console.log(costoGrupo(95000, 9));