import { Mesa } from "./mesa.js";
import { MenuAdmin } from "../menus/menuAdmin.js";

export class SistemaPedidos {
  #mesas;
  #menu;
  #colaPreparacion;

  constructor(menu = []) {
    this.#menu = menu;
    this.#colaPreparacion = [];
    this.#mesas = [
      new Mesa(1),
      new Mesa(2),
      new Mesa(3),
      new Mesa(4)
    ];
  }

  hacerPedido(numeroMesa, indice, cantidad) {
    const mesa = this.#validarMesa(numeroMesa);
    const producto = this.#menu[indice - 1];
    if (!mesa || !producto) return;
    if (!producto) {
      console.log(`No existe el producto con índice ${indiceProducto}`);
      return;
    }

    const pedido = {
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad,
      estado: 'pendiente',
      tiempo: producto.calcularTiempoTotal(cantidad)
    };

    mesa.agregarPedido(pedido);
    this.#actualizarColaPedidos(pedido);
    console.log(`Pedido agregado a la mesa ${numeroMesa}: ${cantidad} - ${producto.nombre}`);

    setTimeout(() => {
      pedido.estado = 'listo';
      console.log(`\nEl pedido de ${pedido.nombre} en mesa ${numeroMesa} está listo.`);
      this.verEstadoPreparacion();
      if (typeof global.mostrarMenu === 'function') global.mostrarMenu();
    }, pedido.tiempo * 1000);
  }

  verEstadoPreparacion() {
    this.#mesas.forEach(mesa => {
      console.log(`Mesa ${mesa.numero}: ${mesa.estadoMesa}`);
    });
  }

  pagarCuenta(numeroMesa) {
    const mesa = this.#validarMesa(numeroMesa);
    if (!mesa) return;

    if (mesa.estadoMesa !== 'Listo para pagar') {
      return console.log(`La mesa ${numeroMesa} no tiene cuenta para pagar`);
    }

    const cuenta = mesa.totalCuenta;
    console.log(`El total a pagar es $${cuenta}`);
    mesa.liberarMesa();
    console.log(`La mesa ${numeroMesa} ha sido liberada`);
  }

  administrarMenu() {
    MenuAdmin();
  }

  #validarMesa(numero) {
    const mesa = this.#mesas.find(m => m.numero === numero);
    if (!mesa) {
      console.log(`Error: la mesa (${numero}) no existe en el sistema!`);
      return null;
    }
    return mesa;
  }

  #buscarProducto(nombre) {
    const producto = this.#menu.find(p => p.nombre === nombre);
    if (!producto) {
      console.log(`Error: el producto (${nombre}) no existe en el sistema`);
      return null;
    }
    return producto;
  }

  #actualizarColaPedidos(pedido) {
    this.#colaPreparacion.push(pedido);
  }

  #calcularTiempoEsperaTotal() {
    const total = this.#colaPreparacion.reduce((acc, p) => acc + p.tiempo, 0);
    console.log(`Tiempo total de espera: ${total} segundos`);
  }

  #limpiarMesa(numeroMesa) {
    const mesa = this.#validarMesa(numeroMesa);
    if (mesa) {
      mesa.liberarMesa();
    }
  }
}