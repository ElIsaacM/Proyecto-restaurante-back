import { Comida } from "../comida.js";

export class Hamburguesa extends Comida {
  #tamano; //("Pequeña", "Mediana", "Grande")

  constructor(nombre, precio, tiempoPreparacion, ingredientes = [], tamano, calorias = 0) {
    super(nombre, precio, tiempoPreparacion, ingredientes, calorias);

    this.#tamano = tamano;
  }

  get tamano() {
    return this.#tamano;
  }

  agregarIng(ingrediente) {
    if (this.ingredientes.includes(ingrediente)) {
      return console.log('El ingrediente ya existe en el producto');
    }

    this.ingredientes.push(ingrediente)
  }

  quitarIng(ingrediente) {
    const index = this.ingredientes.indexOf(ingrediente);
    if (index === -1) {
      return console.log('Error: no existe el ingrediente en la lista');
    }

    this.ingredientes.splice(index, 1);
  }

  calcularTiempoTotal(cantidad) {
    // ACTIVIDAD: Implementar cálculo especializado 
    // 1. Obtener tiempo base usando super.calcularTiempoTotal(cantidad) 
    // 2. Agregar 30 segundos por cada ingrediente extra 
    // 3. Si es tamaño "Grande", agregar 2 minutos más 
    // 4. Retornar tiempo total 
    const tiempoBase = super.calcularTiempoTotal(cantidad);
    const totalIng = this.ingredientes.length;

    let tiempoTotal = tiempoBase + (totalIng * 0.5);

    if (this.#tamano === 'grande') {
      tiempoTotal += 2;
    }

    return console.log(
      `El tiempo de preparacion de ${cantidad} ${this.nombre} es: ${tiempoTotal} mins`
    );
  }


  mostrarDetalles() {
    const base = super.mostrarDetalles();

    return `
      ${base}
      Tamano de la hamburguesa: ${this.#tamano}
    `;
  }
}

// const burger1 = new Hamburguesa('Big mac', 15, 20, ['pan', 'lechuga', 'queso', 'carne'], 'grande')
// console.log(burger1.nombre);
// console.log(burger1.precio);
// console.log(burger1.tiempoPreparacion);
// console.log(burger1.ingredientes);
// console.log(burger1.tamano);
// console.log(burger1.calorias);

// burger1.agregarIng('jamon');
// burger1.agregarIng('jamon');
// console.log(burger1.ingredientes);

// burger1.quitarIng('queso');
// burger1.quitarIng('queso');
// console.log(burger1.ingredientes);

// burger1.calcularTiempoTotal(2);

// const burger2 = new Hamburguesa('Small mac', 15, 20, ['pan', 'lechuga', 'queso', 'carne'], 'pequena');
// burger2.calcularTiempoTotal(1);

// console.log(burger1.mostrarDetalles());