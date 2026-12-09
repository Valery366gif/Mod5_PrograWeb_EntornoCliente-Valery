// talleres.js Lee data/talleres.json, muestra los que tienen cupo (del más barato al más caro) y un resumen con cupos libres y la Panadería más barata.
 

const lista    = document.createElement("ul");
const resumen  = document.createElement("p");
const contenedor = document.querySelector(".seccion") || document.body;

lista.className  = "lista-temario";
resumen.style.fontWeight = "600";
resumen.style.color = "var(--verde)";
resumen.style.marginTop = "16px";

const titulo = document.createElement("h2");
titulo.textContent = "Talleres con cupo";
contenedor.append(titulo, lista, resumen);

fetch("data/talleres.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    const talleres = datos.talleres;

    // 1) Solo los que tienen cupo
    const conCupo = talleres.filter((t) => t.cupos > 0);

    // 2) Del más barato al más caro
    const ordenados = conCupo.slice().sort((a, b) => a.precio - b.precio);

    // 3) Dibujar cada <li>
    ordenados.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = `${t.taller} · ${t.nivel} · ${t.dia} · ₡${t.precio} · ${t.cupos} cupo(s)`;
      lista.append(li);
    });

    // 4) Cupos libres (reduce)
    const libres = ordenados.reduce((s, t) => s + t.cupos, 0);

    // 5) Panadería más barata (find sobre los ya ordenados)
    const panaderiaBarata = ordenados.find((t) => t.taller === "Panadería");

    resumen.textContent =
      `${ordenados.length} talleres con cupo · ${libres} cupos libres` +
      (panaderiaBarata ? ` · Panadería más barata: ${panaderiaBarata.nivel}` : "");
  });