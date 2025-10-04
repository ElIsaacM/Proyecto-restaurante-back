import { Producto } from "../clasesPrimarias/producto.js";

export class Comida extends Producto {
  #ingredientes; //array
  #calorias; //number

  constructor(nombre, precio, tiempoPreparacion, ingredientes = [], calorias = 0) {
    super(nombre, precio, tiempoPreparacion);

    this.#ingredientes = ingredientes;
    this.#calorias = calorias
  }

  get ingredientes() {
    return this.#ingredientes;
  }

  get calorias() {
    return this.#calorias;
  }

  set ingredientes(ingredientes = []) {
    this.#ingredientes = ingredientes;
  }

  calorias() {
    // 5 calorias por ingrediente
    const totalIng = this.#ingredientes.length;
    this.#calorias = totalIng * 5;

    return console.log(
      `El producto ${this.nombre} contiene ${this.#calorias} calorias`
    );
  }

  mostrarDetalles() {
    const base = super.mostrarDetalles()

    return `
      ${base}  
      Detalles de la comida
      - Ingredientes: [${this.ingredientes}]
    `;
  }

  toJSON() {
    return {
      ...super.toJSON(),
      ingredientes: this.#ingredientes,
      calorias: this.#calorias
    }
  }
}

// let comida1 = new Comida('burger', 10, 5, ['Pan', 'Lechuga', 'Carne']);
// console.log(comida1.nombre);
// console.log(comida1.precio);
// console.log(comida1.tiempoPreparacion);
// console.log(comida1.ingredientes);
// console.log(comida1.calorias); // metodo obtener calorias

// comida1.ingredientes = ['Pan', 'Lechuga', 'Carne', 'queso'];
// console.log(comida1.ingredientes);

// comida1.calorias();