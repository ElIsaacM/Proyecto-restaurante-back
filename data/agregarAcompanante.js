import fs from 'fs';
import path from 'path';

import { PapasFritas } from '../productos/acompanante/papaFrita.js';
import { Nuggets } from '../productos/acompanante/nuggets.js';

const ruta = path.resolve(process.cwd(), 'data/dataAcompanantes.json');

const nuggets = [
  new Nuggets(
    'Nuggets Clásicos',
    12,
    6,
    'rápida',
    ['mayonesa', 'kétchup']
  ),

  new Nuggets(
    'Nuggets BBQ',
    14,
    8,
    'lenta',
    ['salsa BBQ', 'mostaza dulce']
  ),

  new Nuggets(
    'Nuggets Picantes',
    13,
    7,
    'rápida',
    ['sriracha', 'ajo cremoso']
  )
];

const papas = [
  new PapasFritas(
    'Papas Criollas con Ajo',
    10,
    5,
    'criolla',
    ['salsa de ajo', 'mayonesa']
  ),

  new PapasFritas(
    'Papas Fritas Clásicas',
    8,
    4,
    'normal',
    ['kétchup', 'mostaza']
  ),

  new PapasFritas(
    'Papas Criollas Picantes',
    11,
    6,
    'criolla',
    ['sriracha', 'salsa tártara']
  )
];

export function GuardarAcompanante(nuevoAcompanante) {
  let productosActuales = [];

  try {
    const linea = fs.readFileSync(ruta, 'utf-8');
    productosActuales = JSON.parse(linea);
  } catch (error) {
    console.log('Archivo no existe o está vacío. Se creará uno nuevo.');
  }

  const actualizados = [...productosActuales, ...nuevoAcompanante.map(p => p.toJSON())];

  fs.writeFileSync(ruta, JSON.stringify(actualizados, null, 2), 'utf-8');
  console.log('Menú actualizado en dataAcompanantes.json');
}

const acompanantes = JSON.parse(fs.readFileSync(ruta, 'utf-8'));

export const acompanantesInstanciados = acompanantes.map(a => {
  if (a.papa === 'criolla' || a.papa === 'normal') {
    return new PapasFritas(a.nombre, a.precio, a.tiempoPreparacion, a.papa, a.salsas);
  } else {
    return new Nuggets(a.nombre, a.precio, a.tiempoPreparacion, a.coccion, a.salsas);
  }
});
