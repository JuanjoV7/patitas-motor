const modulo = require("../src/dominio/catalogo");
const catalogo = modulo.catalogo;
const consultas = catalogo.subcategorias[0];
const cirugias = catalogo.subcategorias[1];
const vacunas = catalogo.subcategorias[2];
const esterilizacion = cirugias.subcategorias[0];
const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };


console.log(modulo.buscarServicio(catalogo, "Consulta general"));   // { nombre: 'Consulta general', precio: 60000 }
console.log(modulo.buscarServicio(catalogo, "Gata"));               // { nombre: 'Gata', precio: 280000 }
console.log(modulo.buscarServicio(catalogo, "Peluquería"));         // null
console.log(modulo.buscarServicio(vacia, "Gata"));                  // null 


console.log(modulo.rutaDeServicio(catalogo, "Consulta general"));   // [ 'Patitas', 'Consultas', 'Consulta general' ]
console.log(modulo.rutaDeServicio(catalogo, "Gata"));               // [ 'Patitas', 'Cirugías', 'Esterilización', 'Gata' ]
console.log(modulo.rutaDeServicio(catalogo, "Peluquería"));         // null
console.log(modulo.rutaDeServicio(vacia, "Gata"));                  // null 


console.log(modulo.sumaServicios(vacunas), modulo.precioPaquete(vacunas));               // 130000 117000
console.log(modulo.sumaServicios(esterilizacion), modulo.precioPaquete(esterilizacion)); // 630000 567000
console.log(modulo.sumaServicios(cirugias), modulo.precioPaquete(cirugias));             // 780000 702000
console.log(modulo.sumaServicios(catalogo), modulo.precioPaquete(catalogo));             // 1300000 1170000
console.log(modulo.sumaServicios(vacia), modulo.precioPaquete(vacia));                   // 0 0


console.log(modulo.serviciosEnRango(catalogo, 80000, 150000).map((s) => s.nombre));   // los 5 del criterio
console.log(modulo.serviciosEnRango(catalogo, 40000, 50000).map((s) => s.nombre));    // [ 'Rabia' ] (primer nivel)
console.log(modulo.serviciosEnRango(catalogo, 300000, 400000).map((s) => s.nombre));  // [ 'Perra' ] (nivel más profundo)
console.log(modulo.serviciosEnRango(catalogo, 1, 1000));                              // [] (ninguno)
console.log(modulo.serviciosEnRango(vacia, 0, 1000000));                              // [] (categoría vacía)


function buscarContando(categoria, nombre, contador) {
  contador.visitas += 1;
  const servicio = categoria.servicios.find((s) => s.nombre === nombre);
  if (servicio) return servicio;
  for (const sub of categoria.subcategorias) {
    const encontrado = buscarContando(sub, nombre, contador);
    if (encontrado) return encontrado;
  }
  return null;
}
for (const nombre of ["Consulta general", "Gata", "Peluquería"]) {
  const contador = { visitas: 0 };
  buscarContando(catalogo, nombre, contador);
  console.log(`${nombre}: visitó ${contador.visitas} de 7 categorías`);
}


function precioPaqueteConError(categoria) {
  let suma = categoria.servicios.reduce((t, s) => t + s.precio, 0);
  for (const sub of categoria.subcategorias) {
    suma += precioPaqueteConError(sub);
  }
  return suma * 0.9;
}
console.log(precioPaqueteConError(cirugias), modulo.precioPaquete(cirugias));   // 631800 702000
console.log(precioPaqueteConError(catalogo), modulo.precioPaquete(catalogo));   // 970380 1170000