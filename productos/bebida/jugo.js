// tipo (en agua, en leche)
import { Bebida } from "../bebida.js";

export class Jugo extends Bebida {
  #tipo;

  constructor(nombre, precio, tiempoPreparacion, tamano, temperatura, tipo) {
    super(nombre, precio, tiempoPreparacion, tamano, temperatura);

    this.#tipo =tipo;
  }

  get tipo() {
    return this.#tipo;
  }

  set tipo(tipo) {
    if(tipo !== 'agua' && tipo !== 'leche') {
      return console.log('Error: el tipo ingresado no existe en el sistema!');
    }

    this.#tipo = tipo;
  }

  mostrarDetalles() {
    const base = super.mostrarDetalles();

    return `
      ${base}
      Tipo de jugo: en ${this.#tipo}
    `;
  }

  toJSON() {
    return {
      ...super.toJSON(),
      tipo: this.#tipo
    }
  }
}

// const Jugo1 = new Jugo('mango', 5, 8, 'mediano', 'fria', 'cero');

// console.log(Jugo1.nombre);
// console.log(Jugo1.precio);
// console.log(Jugo1.tiempoPreparacion);
// console.log(Jugo1.tamano);
// console.log(Jugo1.temperatura);
// console.log(Jugo1.tipo);

// Jugo1.tipo = 'original';
// Jugo1.tipo = 'agua';
// console.log(Jugo1.tipo);

// console.log(Jugo1.mostrarDetalles());