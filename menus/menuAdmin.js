import readline from 'readline';

import { GuardarAcompanante } from "../data/agregarAcompanante.js";
import { GuardarComida } from "../data/AgregarComida.js";
import { GuardarBebida } from "../data/agregarBebida.js";
import { GuardarPorTipo } from '../data/guardarPorTipo.js';

import { Hamburguesa } from '../productos/comida/hamburguesa.js';
import { Ensalada } from '../productos/comida/ensalada.js';
import { Gaseosa } from '../productos/bebida/gaseosa.js';
import { Jugo } from '../productos/bebida/jugo.js';
import { Nuggets } from '../productos/acompanante/nuggets.js';
import { PapasFritas } from '../productos/acompanante/papaFrita.js';

import { mostrarMenu, mostrarProductosDisponibles } from './menuPrincipal.js';
import { menuProductos } from './menuPrincipal.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function productoNuevo(claseProducto, args) {
  const instancia = new claseProducto(...args);
  return [instancia];
}

export function MenuAdmin() {
  console.log(`
    Menu admin:
    1. Agregar producto 
    2. Actualizar producto
    3. Eliminar producto 
    4. Salir
  `);

  rl.question('Digite una opción: ', (opcionMenu) => {
    switch (opcionMenu) {
      case '1':
        console.log(`
          ¿Qué tipo de producto desea administrar?
          1. Comidas
          2. Bebidas
          3. Acompañantes   
        `);
        rl.question('Digite una opción: ', (opcionTipo) => {
          if (opcionTipo === '1') {
            const args = ['Ensalada Clásica', 25, 10, ['tomate', 'lechuga'], 'salada'];
            const nuevo = productoNuevo(Ensalada, args);
            GuardarComida(nuevo);
          } else if (opcionTipo === '2') {
            const args = ['Jugo de Mango', 6, 3, 'mediano', 'frío', 'agua'];
            const nueva = productoNuevo(Jugo, args);
            GuardarBebida(nueva);
          } else if (opcionTipo === '3') {
            const args = ['Papas Criollas', 10, 5, 'criolla', ['mayonesa']];
            const nueva = productoNuevo(PapasFritas, args);
            GuardarAcompanante(nueva);
          } else {
            console.log(`No existe la opción ${opcionTipo} en el sistema`);
          }

          MenuAdmin(); // ✅ solo dentro del callback
        });
        break;

      case '2':
        mostrarProductosDisponibles();
        rl.question('Índice del producto a actualizar: ', (i) => {
          const index = Number(i) - 1;
          const producto = menuProductos[index];
          if (!producto) {
            console.log('Índice inválido');
            return MenuAdmin();
          }

          rl.question('Nuevo nombre: ', (nombre) => {
            rl.question('Nuevo precio: ', (precio) => {
              producto.nombre = nombre;
              producto.precio = Number(precio);
              GuardarPorTipo(producto, 'actualizar');
              MenuAdmin(); // ✅ solo aquí
            });
          });
        });
        break;

      case '3':
        mostrarProductosDisponibles();
        rl.question('Índice del producto a eliminar: ', (i) => {
          const index = Number(i) - 1;
          const producto = menuProductos[index];
          if (!producto) {
            console.log('Índice inválido!');
            return MenuAdmin();
          }

          GuardarPorTipo(producto, 'eliminar');
          console.log(`🗑️ Producto eliminado: ${producto.nombre}`);
          MenuAdmin(); // ✅ solo aquí
        });
        break;

      case '4':
        console.log('Saliendo...');
        setTimeout(() => {
          mostrarMenu();
        }, 3000);
        break;

      default:
        console.log('Ingrese una opción válida');
        MenuAdmin();
        break;
    }
  });
}