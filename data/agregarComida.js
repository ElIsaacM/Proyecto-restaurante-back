import fs from 'fs'
import path from 'path';

import { Ensalada } from '../productos/comida/ensalada.js';
import { Hamburguesa } from '../productos/comida/hamburguesa.js';

const ruta = path.resolve(process.cwd(), 'data/dataComidas.json');

const ensaladas = [
  new Ensalada(
    'Ensalada Tropical',
    18,
    6,
    ['piña', 'manzana', 'nuez', 'yogur'],
    'dulce',
    250
  ),

  new Ensalada(
    'Ensalada César',
    22,
    8,
    ['lechuga romana', 'pollo', 'queso parmesano', 'crutones', 'aderezo césar'],
    'salada',
    320
  ),

  new Ensalada(
    'Ensalada Mediterránea',
    20,
    7,
    ['pepino', 'tomate cherry', 'aceitunas negras', 'queso feta', 'aceite de oliva'],
    'salada',
    280
  )
];

const hamburguesas = [
  new Hamburguesa(
    'Hamburguesa Clásica',
    25,
    10,
    ['carne de res', 'queso cheddar', 'lechuga', 'tomate', 'pan brioche'],
    'mediana',
    550
  ),

  new Hamburguesa(
    'Hamburguesa BBQ',
    30,
    12,
    ['carne de res', 'cebolla caramelizada', 'tocino', 'queso suizo', 'salsa BBQ'],
    'grande',
    720
  ),

  new Hamburguesa(
    'Hamburguesa Vegana',
    22,
    9,
    ['hamburguesa de lentejas', 'aguacate', 'rúgula', 'tomate', 'pan integral'],
    'mediana',
    430
  )
];

export function GuardarComida(nuevaComida) {
  let productosActuales = [];

  try {
    const linea = fs.readFileSync(ruta, 'utf-8');
    productosActuales = JSON.parse(linea);
  } catch (error) {
    console.log('Archivo no existe o está vacío. Se creará uno nuevo.');
  }

  const actualizados = [...productosActuales, ...nuevaComida.map(p => p.toJSON())];

  fs.writeFileSync(ruta, JSON.stringify(actualizados, null, 2), 'utf-8');
  console.log('Menú actualizado en dataComidas.json');
}

const comidas = JSON.parse(fs.readFileSync(ruta, 'utf-8'));

export const comidasInstanciadas = comidas.map(c => {
  if (c.tipo === 'dulce' || c.tipo === 'salada') {
    return new Ensalada(
      c.nombre, c.precio, c.tiempoPreparacion, c.ingredientes, c.tipo
    );
  } else {
    return new Hamburguesa(
      c.nombre, c.precio, c.tiempoPreparacion, c.ingredientes, c.tamano, c.calorias
    );
  }
});
