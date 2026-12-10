// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas de negocio
const PRECIO_EXTRA = 3500; // Mascarilla hidratante
const CANTIDAD_DESCUENTO = 2; // desde 2 unidades hay descuento
const PORCENTAJE_DESCUENTO = 15; // 15 %

class Registro {
  // Crea la cita; si no llega fecha, usa la actual
  constructor(cliente, item, cantidad, extra, fecha) {
    this.cliente = cliente;
    this.item = item;
    this.cantidad = Number(cantidad);
    this.extra = extra;
    this.fecha = fecha || new Date().toISOString();
  }

  // Precio por cantidad
  subtotal() {
    return this.item.precio * this.cantidad;
  }

  // 15 % del subtotal si la cantidad llega al mínimo; si no, 0
  descuento() {
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      return Math.round(this.subtotal() * PORCENTAJE_DESCUENTO / 100);
    }
    return 0;
  }

  // Subtotal menos descuento, más la mascarilla si se marcó
  total() {
    let total = this.subtotal() - this.descuento();
    if (this.extra) {
      total += PRECIO_EXTRA;
    }
    return total;
  }

  // Texto para el historial: cliente · cantidad × nombre · ₡total · fecha
  resumen() {
    const total = this.total().toLocaleString("es-CR");
    const fecha = new Date(this.fecha).toLocaleDateString("es-CR");
    return `${this.cliente} · ${this.cantidad} × ${this.item.nombre} · ₡${total} · ${fecha}`;
  }
}