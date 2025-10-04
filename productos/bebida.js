import { Producto } from "../clasesPrimarias/producto.js";

export class Bebida extends Producto {
  #tamano; // ("Pequeña", "Mediana", "Grande")
  #temperatura; // ("Fría", "Natural", "Caliente")
  // el tiempo de preparacion es menor

  constructor(nombre, precio, tiempoPreparacion, tamano, temperatura) {
    super(nombre, precio, tiempoPreparacion);

    this.#tamano = tamano;
    this.#temperatura = temperatura;
  }

  get tamano() {
    return this.#tamano;
  }

  get temperatura() {
    return this.#temperatura;
  }

  calcularTiempoTotal(cantidad) {
    // ACTIVIDAD: Las bebidas son más rápidas 
    // 1. Obtener tiempo base usando super() 
    // 2. Reducir tiempo a la mitad (mínimo 1 minuto) 
    // 3. Si es bebida "Caliente", agregar 2 minutos 
    const tiempoBase = super.calcularTiempoTotal(cantidad);
    let tiempoTotal = tiempoBase / 2;

    if(tiempoTotal < 1) {
      tiempoTotal = 1
    } else if(this.#temperatura === 'caliente') {
      tiempoTotal += 2;
    }

    return `El tiempo de preparacion de ${cantidad} ${this.nombre} es de: ${tiempoTotal} mins`;
  }

  mostrarDetalles() {
    // Mostrar tamaño y temperatura
    const base = super.mostrarDetalles();

    return `
      ${base}
      Detalles de la bebida
      - Tamano: ${this.#tamano}
      - Temperatura: ${this.#temperatura}
    `;
  }

  toJSON() {
    return{
      ...super.toJSON(),
      tamano: this.#tamano,
      temperatura: this.#temperatura
    }
  }
}

// const bebida1 = new Bebida('premio', 5, 1, 'mediana', 'fria');
// const bebida2 = new Bebida('cafe', 3, 8, 'pequeno', 'caliente');

// console.log(bebida1.nombre);
// console.log(bebida1.precio);
// console.log(bebida1.tiempoPreparacion);
// console.log(bebida1.tamano);
// console.log(bebida1.temperatura);

// console.log(bebida1.calcularTiempoTotal(2));
// console.log(bebida2.calcularTiempoTotal(2));

// console.log(bebida2.mostrarDetalles());