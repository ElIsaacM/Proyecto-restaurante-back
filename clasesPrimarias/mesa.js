export class Mesa {
  #numero; // Number identificador de la mesa (1-4)
  #pedidos; // Array que almacena los pedidos de la mesa
  #ocupada; // Boolean que indica si la mesa tiene pedidos pendientes
  // El usuario no debe alterar estas propiedades para evitar interferencias con otras mesas
  // Si alguien modifica (pedidos), se corre el riesgo de que la cuenta sea menor de lo que deberia

  constructor(numero, pedidos = [], ocupada = false) {
    this.#numero = numero;
    this.#pedidos = pedidos;
    this.#ocupada = ocupada;
  }

  get numero() {
    return this.#numero;
  }

  get pedidos() {
    return this.#pedidos;
  }

  get ocupada() {
    return this.#ocupada;
  }

  get totalCuenta() {
    // Debe calcular la suma total de todos los pedidos de la mesa 
    // Recorrer #pedidos y sumar (precio * cantidad) de cada uno 
    return this.#pedidos.reduce((total, pedido) => {
      return total += (pedido.precio * pedido.cantidad);
    }, 0);
  }

  agregarPedido(pedido) {
    this.#pedidos.push(pedido);
    this.#ocupada = true;
  }

  get estadoMesa() {
    // Debe retornar string: "Libre", "Ocupada" o "Listo para pagar" 
    // Basado en si tiene pedidos y su estado de preparación 
    if (this.#pedidos.length === 0) return `libre`;

    const todosListos = this.#pedidos.every(p => p.estado === 'listo');
    return todosListos ? 'Listo para pagar' : 'Ocupada';
  }

  get cantidadPedidos() {
    // Debe retornar el número total de pedidos en la mesa 
    return this.#pedidos.length;
  }

  liberarMesa() {
    this.#pedidos = [];
    this.#ocupada = false;
  }
}

const mesa1 = new Mesa(1);
mesa1.agregarPedido({ nombre: 'Pizza', precio: 20, cantidad: 2 });
mesa1.agregarPedido({ nombre: 'Gaseosa', precio: 5, cantidad: 3 });

console.log(mesa1.totalCuenta, '$'); // → 55
