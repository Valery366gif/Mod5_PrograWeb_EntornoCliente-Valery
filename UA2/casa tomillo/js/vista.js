class VistaGrupo {
  mostrar(grupo) {
    console.log(`${grupo.taller} — ${grupo.ocupados()} de 8`);
    grupo.lista.forEach((item) => {
      console.log(`  - ${item.nombre}: ${item.personas}`);
    });
  }

  error(texto) {
    console.error(texto);
  }
}