export class Producto {
  #nombre;
  #precio;
  #tiempoPreparacion;
  // Estas clases deben ser privadas para que no sean accesibles o modificadas desde otras clases(cliente)

  constructor(nombre, precio, tiempoPreparacion) {
    this.#nombre = nombre;
    this.#precio = precio;
    this.#tiempoPreparacion = tiempoPreparacion;
  }

  get nombre() {
    // Debe retornar el valor de #nombre
    return this.#nombre;
  }

  get precio() {
    // Debe retornar el valor de #precio
    return this.#precio;
  }

  get tiempoPreparacion() {
    // Debe retornar el valor de #tiempoPreparacion 
    return this.#tiempoPreparacion;
  }

  set precio(nuevoPrecio) {
    // VALIDAR: precio debe ser mayor a 0 
    // Si no es válido, lanzar Error con mensaje descriptivo 
    // Si es válido, asignar a #precio 
    if (nuevoPrecio <= 0) {
      return console.log('Error: El nuevo precio debe ser mayor a $0');
    }

    this.#precio = nuevoPrecio;
  }

  set tiempoPreparacion(nuevoTiempo) {
    // VALIDAR: tiempo debe ser mayor a 0  
    // Si no es válido, lanzar Error 
    // Si es válido, asignar a #tiempoPreparacion 
    if (nuevoTiempo <= 0) {
      return console.log('Error: el nuevo tiempo debe ser mayor a 0 mins');
    }

    this.#tiempoPreparacion = nuevoTiempo;
  }

  set nombre(nuevoNombre) {
    // VALIDAR: nombre no puede estar vacío o solo espacios 
    // Si no es válido, lanzar Error 
    // Si es válido, asignar a #nombre (eliminar espacios extra)
    if (!nuevoNombre.trim()) {
      return console.log('Error: El nombre ingresado no debe estar vacio!');
    }

    this.#nombre = nuevoNombre.trim();
  }

  calcularTiempoTotal(cantidad) {
    if (this.#tiempoPreparacion <= 0 || cantidad <= 0) {
      throw new Error('Tiempo y cantidad deben ser mayores a 0');
    }
    return this.#tiempoPreparacion * cantidad;
  }

  mostrarDetalles() {
    // (base): Mostrar solo información básica
    return `
      \nInfo producto:
      - Nombre: ${this.nombre}
      - Precio: $${this.#precio}
      - Tiempo de preparacion: ${this.#tiempoPreparacion} mins
    `;
  }

  toJSON() {
    return {
      nombre: this.nombre,
      precio: this.precio,
      tiempoPreparacion: this.tiempoPreparacion
    };
  }
}

// Probar la clase

// let producto1 = new Producto('producto', 2000, 15);
// console.log(producto1.nombre);
// console.log(producto1.precio);
// console.log(producto1.tiempoPreparacion, 'mins');

// producto1.precio = 0;
// console.log(producto1.precio);

// producto1.tiempoPreparacion = 0;
// console.log(producto1.tiempoPreparacion);

// producto1.nombre = ' burger ';
// console.log(producto1.nombre);

// producto1.calcularTiempoTotal(5);

// console.log(producto1.mostrarDetalles());