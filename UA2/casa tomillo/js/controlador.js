class ControladorGrupo {
  constructor(modelo, vista) {
    this.modelo = modelo;
    this.vista = vista;
  }

  inscribir(nombre, personas) {
    const inscripcion = new Inscripcion(nombre, personas);
    const aceptada = this.modelo.agregar(inscripcion);
    if (!aceptada) {
      this.vista.error(`No hay cupo para ${nombre} (${personas})`);
    }
  }

  actualizar() {
    this.vista.mostrar(this.modelo);
  }
}