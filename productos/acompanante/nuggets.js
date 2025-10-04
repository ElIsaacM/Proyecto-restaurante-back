// coccion
import { Acompanante } from "../acompanante.js";

export class Nuggets extends Acompanante {
  #coccion;

  constructor(nombre, precio, tiempoPreparacion, coccion, salsas) {
    super(nombre, precio, tiempoPreparacion, salsas);

    this.#coccion = coccion;
  }

  get coccion() {
    if (this.tiempoPreparacion < 10) {
      return this.tiempoPreparacion = tiempo, this.#coccion = 'rapida';
    }

    return this.#coccion = 'lenta'
  }

  coccion() {
    if (this.tiempoPreparacion) {
      return this.#coccion = 'rapida';
    }

    return this.#coccion = 'lenta'
  }

  mostrarDetalles() {
    const base = super.mostrarDetalles();

    return `
      ${base}
      Tipo de coccion: ${this.coccion()}
    `;
  }

  calcularTiempoTotal(cantidad) {
    const tiempoBase = super.calcularTiempoTotal(cantidad);
    const totalIng = this.ingredientes.length;

    let tiempoTotal = tiempoBase + (totalIng * 0.2);

    return console.log(
      `El tiempo de preparacion de ${cantidad} ${this.nombre} es: ${tiempoTotal} mins`
    );
  }
}

// const nugget1 = new Nuggets('cajita', 15, 13, 'lenta', ['miel', 'casera']);
// console.log(nugget1.nombre);
// console.log(nugget1.precio);
// console.log(nugget1.tiempoPreparacion);
// console.log(nugget1.coccion);
// console.log(nugget1.salsas);

// nugget1.tiempoPreparacion = 9;
// console.log(nugget1.tiempoPreparacion);
// console.log(nugget1.mostrarDetalles());