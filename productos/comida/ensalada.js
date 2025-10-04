import { Comida } from "../comida.js";

export class Ensalada extends Comida {
  #tipo; // (dulce, salada)

  constructor(nombre, precio, tiempoPreparacion, ingredientes = [], tipo) {
    super(nombre, precio, tiempoPreparacion, ingredientes);

    this.#tipo = tipo;
  }

  get tipo() {
    return this.#tipo;
  }

  mostrarDetalles() {
    const base = super.mostrarDetalles();

    return `
      ${base}
      Tipo de ensalada: ${this.#tipo}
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

  toJSON() {
    return{
      ...super.toJSON(),
      tipo: this.#tipo
    }
  }
}

// const ensalada1 = new Ensalada('Super ensalada', 12, 10, ['lechuga', 'mango', 'manzana'], 'dulce');
// console.log(ensalada1.nombre);
// console.log('$', ensalada1.precio);
// console.log(ensalada1.tiempoPreparacion, 'mins');
// console.log(ensalada1.ingredientes);
// console.log(ensalada1.tipo);
// console.log(ensalada1.calorias);

// console.log(ensalada1.mostrarDetalles());