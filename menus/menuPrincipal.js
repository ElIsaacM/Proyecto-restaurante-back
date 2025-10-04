import readline from 'readline';

import { SistemaPedidos } from '../clasesPrimarias/sistemaPedidos.js';
import { bebidasInstanciadas } from '../data/agregarBebida.js';
import { comidasInstanciadas } from '../data/AgregarComida.js';
import { acompanantesInstanciados } from '../data/agregarAcompanante.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

export const menuProductos = [
  ...comidasInstanciadas,
  ...bebidasInstanciadas,
  ...acompanantesInstanciados
];

const sistema = new SistemaPedidos(menuProductos);

export function mostrarProductosDisponibles() {
  console.clear();
  console.log('~ Productos disponibles:\n');

  menuProductos.forEach((p, index) => {
    const tipo =
      typeof p.tipo === 'function' ? p.tipo() :
        typeof p.papa === 'function' ? p.papa() :
          typeof p.coccion === 'function' ? p.coccion() :
            typeof p.tamano === 'function' ? p.tamano() :
              p.tipo || p.papa || p.coccion || p.tamano || '—';

    const extra = p.ingredientes ? `Ingredientes: ${p.ingredientes.join(', ')}` :
      p.salsas ? `Salsas: ${p.salsas.join(', ')}` :
        '';

    console.log(`${index + 1}. ${p.nombre} - $${p.precio} - ${p.tiempoPreparacion} mins`);
    console.log(`   Tipo: ${tipo || '-'}`);
    if (extra) console.log(`   ${extra}`);
    console.log('');
  });
}

export function mostrarMenu() {
  console.log(`
  Menu restaurante XD
  1. Hacer un pedido
  2. Ver estado de preparación de los pedidos
  3. Pagar la cuenta
  4. Modo administrador (solo para registrar productos)
  5. Salir del sistema
  `);

  rl.question('Seleccione una opción: ', (opcion) => {
    switch(opcion.trim()) {
      case '1':
        mostrarProductosDisponibles();
        rl.question('Número de mesa: ', (mesa) => {
          rl.question('Producto: ', (producto) => {
            rl.question('Cantidad: ', (cantidad) => {
              sistema.hacerPedido(Number(mesa), producto.trim(), Number(cantidad));
              mostrarMenu();
            });
          });
        });
        break;

      case '2':
        sistema.verEstadoPreparacion();
        mostrarMenu();
        break;

      case '3':
        rl.question('Número de mesa a pagar: ', (mesa) => {
          sistema.pagarCuenta(Number(mesa));
          mostrarMenu();
        });
        break;

      case '4':
        const contrasena = 'admin';
        rl.question('Ingrese la contrasena: ', (contrasenaIngresada) => {
          if(contrasena !== contrasenaIngresada) {
            return console.log('Error: contrasena incorrecta'),
            mostrarMenu();
          }

          sistema.administrarMenu();
        })
        break;

      case '5':
        console.log('Saliendo del sistema...');
        rl.close();
        break;

      default:
        console.log('Opción inválida');
        mostrarMenu();
        break;
    }
  });
}
