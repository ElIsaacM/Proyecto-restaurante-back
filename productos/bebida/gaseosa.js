// tipo (cero, original)
import { Bebida } from "../bebida.js";

export class Gaseosa extends Bebida {
  #tipo;

  constructor(nombre, precio, tiempoPreparacion, tamano, temperatura, tipo) {
    super(nombre, precio, tiempoPreparacion, tamano, temperatura);

    this.#tipo = tipo;
  }

  get tipo() {
    return this.#tipo;
  }

  set tipo(tipo) {
    if (tipo !== 'cero' && tipo !== 'original') {
      return console.log('Error: el tipo ingresado no existe en el sistema!');
    }

    this.#tipo = tipo;
  }

  mostrarDetalles() {
    const base = super.mostrarDetalles();

    return `
      ${base}
      Tipo de gaseosa: ${this.#tipo}
    `;
  }

  toJSON() {
    return {
      ...super.toJSON(),
      tipo: this.#tipo
    }
  }
}

// const gaseosa1 = new Gaseosa('premio', 5, 1, 'mediana', 'fria', 'cero');

// console.log(gaseosa1.nombre);
// console.log(gaseosa1.precio);
// console.log(gaseosa1.tiempoPreparacion);
// console.log(gaseosa1.tamano);
// console.log(gaseosa1.temperatura);
// console.log(gaseosa1.tipo);

// gaseosa1.tipo = 'tipo';
// gaseosa1.tipo = 'original';
// console.log(gaseosa1.tipo);