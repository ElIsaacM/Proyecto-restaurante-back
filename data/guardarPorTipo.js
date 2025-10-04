import fs from 'fs';
import path from 'path';

const rutas = {
  comidas: path.resolve(process.cwd(), 'data/dataComidas.json'),
  bebidas: path.resolve(process.cwd(), 'data/dataBebidas.json'),
  acompanantes: path.resolve(process.cwd(), 'data/dataAcompanantes.json')
}

function detectarTipo(producto) {
  if('ingredientes' in producto) return 'comidas';
  if('temperatura' in producto) return 'bebidas';
  if('salsas' in producto) return 'acompanantes';
  return null;
}

export function GuardarPorTipo(producto, modo = 'actualizar') {
  const tipo = detectarTipo(producto);
  if(!tipo) {
    return console.log('No se pudo detectar el tipo de producto');
  }

  const ruta = rutas[tipo];
  let lista = [];

  try {
    lista = JSON.parse(fs.readFileSync(ruta, 'utf-8'));
  } catch(error) {
    console.log('Archivo vacio o inexistente, se creara uno');
  }

  const index = lista.findIndex(p => p.nombre === producto.nombre);

  if(modo === 'actualizar') {
    if(index === -1) return console.log('Producto no encontrado');
    lista[index] = producto;
    console.log(`Producto ${producto.nombre} actualizado en ${tipo}`);
  } else if( modo === 'eliminar') {
    if(index === -1) return console.log('Producto no encontrado');
    lista.splice(index, 1);
    console.log(`Producto eliminado de ${tipo}`);
  }

  fs.writeFileSync(ruta, JSON.stringify(lista, null, 2), 'utf-8');
}