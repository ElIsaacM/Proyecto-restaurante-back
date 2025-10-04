import { Producto } from "../clasesPrimarias/producto.js";

export class Acompanante extends Producto {
  #salsas;

  constructor(nombre, precio, tiempoPreparacion, salsas = []) {
    super(nombre, precio, tiempoPreparacion);

    this.#salsas = salsas;
  }

  get salsas() {
    return this.#salsas;
  }

  set salsas(salsas = []) {
    this.#salsas = salsas;
  }

  mostrarDetalles() {
    // Mostrar si incluye salsas
    const base = super.mostrarDetalles();

    const salsas = () => {
      if (this.#salsas.length === 0) {
        return `No incluye salsas`;
      }

      return this.#salsas.join(', ');
    }

    return `
      ${base}
      Salsas
      - ${salsas()}
    `;
  }

  toJSON() {
    return{
      ...super.toJSON(),
      salsas: this.#salsas
    }
  }
}

// const acompanante1 = new Acompanante('big papas', 10, 14, ['roja', 'de la casa']);
// console.log(acompanante1.nombre);
// console.log(acompanante1.precio);
// console.log(acompanante1.tiempoPreparacion);
// console.log(acompanante1.salsas);

// acompanante1.salsas = ['guacamole', 'rosada', 'roja'];
// console.log(acompanante1.salsas);

// console.log(acompanante1.mostrarDetalles());

// const acompanante2 = new Acompanante('big papas', 10, 14);
// console.log(acompanante2.mostrarDetalles());