import fs from 'fs';
import path from 'path';

import { Gaseosa } from '../productos/bebida/gaseosa.js';
import { Jugo } from '../productos/bebida/jugo.js';

const ruta = path.resolve(process.cwd(), 'data/dataBebidas.json');

const gaseosas = [
  new Gaseosa(
    'Coca-Cola Original',
    5,
    2,
    'mediana',
    'fría',
    'original'
  ),

  new Gaseosa(
    'Pepsi Cero',
    5,
    2,
    'grande',
    'helada',
    'cero'
  ),

  new Gaseosa(
    'Sprite Cero',
    5,
    2,
    'pequeña',
    'fría',
    'cero'
  )
];

const jugos = [
  new Jugo(
    'Jugo de Mango',
    6,
    3,
    'mediano',
    'frío',
    'agua'
  ),

  new Jugo(
    'Jugo de Fresa con Leche',
    7,
    4,
    'grande',
    'helado',
    'leche'
  ),

  new Jugo(
    'Jugo de Papaya',
    6,
    3,
    'pequeño',
    'frío',
    'leche'
  )
];

export function GuardarBebida(nuevaBebida) {
  let productosActuales = [];

  try {
    const linea = fs.readFileSync(ruta, 'utf-8');
    productosActuales = JSON.parse(linea);
  } catch(error) {
    console.log('Archivo no existe o está vacío. Se creará uno nuevo.');
  }

  const actualizados = [...productosActuales, ...nuevaBebida.map(p => p.toJSON())];

  fs.writeFileSync(ruta, JSON.stringify(actualizados, null, 2), 'utf-8');
  console.log('Menú actualizado en dataBebidas.json');
}

const bebidas = JSON.parse(fs.readFileSync(ruta, 'utf-8'));

export const bebidasInstanciadas = bebidas.map(b => {
  if (b.tipo === 'original' || b.tipo === 'cero') {
    return new Gaseosa(b.nombre, b.precio, b.tiempoPreparacion, b.tamano, b.temperatura, b.tipo);
  } else {
    return new Jugo(b.nombre, b.precio, b.tiempoPreparacion, b.tamano, b.temperatura, b.tipo);
  }
});
