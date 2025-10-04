// tipo (criolla, normal)
import { Acompanante } from "../acompanante.js";

export class PapasFritas extends Acompanante {
  #papa;

  constructor(nombre, precio, tiempoPreparacion, papa, salsas) {
    super(nombre, precio, tiempoPreparacion, salsas);

    this.#papa = papa;
  }

  get papa() {
    return this.#papa;
  }

  set papa(papa) {
    if(papa !== 'criolla' && papa !== 'normal') {
      return console.log('Error: no existe el tipo de papa en el sistema');
    }

    this.#papa = papa;
  }

  mostrarDetalles() {
    const base = super.mostrarDetalles();

    return `
      ${base}
      Tipo de papa: ${this.#papa}
    `;
  }
}

// const papa1 = new PapasFritas('cajita', 15, 13, 'normal', ['miel', 'casera']);
// console.log(papa1.nombre);
// console.log(papa1.precio);
// console.log(papa1.tiempoPreparacion);
// console.log(papa1.papa);
// console.log(papa1.salsas);

// papa1.papa = 'criolla';
// papa1.papa = 'cri';
// console.log(papa1.mostrarDetalles());