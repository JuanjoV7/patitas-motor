const catalogo = {
  nombre: "Patitas", servicios: [], subcategorias: [
    { nombre: "Consultas", servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 }],
      subcategorias: [
        { nombre: "Especializada", servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 }], subcategorias: [] }] },
    { nombre: "Cirugías", servicios: [], subcategorias: [
        { nombre: "Esterilización", servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 }], subcategorias: [] },
        { nombre: "Limpieza dental", servicios: [
            { nombre: "Con anestesia", precio: 150000 }], subcategorias: [] }] },
    { nombre: "Vacunas", servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 }], subcategorias: [] }
  ]
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  console.log(`${" ".repeat(nivel * 2)}${categoria.nombre}`);
  for (const servicio of categoria.servicios) {
    console.log(`${" ".repeat((nivel + 1) * 2)}- ${servicio.nombre}: $${servicio.precio}`);
  }
  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  let max = 0;
  for (const sub of categoria.subcategorias) {
    max = Math.max(max, profundidad(sub));
  }
  return 1 + max;
}

function buscarServicio(categoria, nombre) {
  const servicio = categoria.servicios.find((s) => s.nombre === nombre);
  if (servicio) return servicio;
  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado) return encontrado;
  }
  return null;
}

function rutaDeServicio(categoria, nombre) {
  if (categoria.servicios.some((s) => s.nombre === nombre)) return [categoria.nombre, nombre];
  for (const sub of categoria.subcategorias) {
    const ruta = rutaDeServicio(sub, nombre);
    if (ruta) return [categoria.nombre, ...ruta];
  }
  return null;
}


function sumaServicios(categoria) {
  let suma = categoria.servicios.reduce((t, s) => t + s.precio, 0);
  for (const sub of categoria.subcategorias) {
    suma += sumaServicios(sub);
  }
  return suma;
}

function precioPaquete(categoria) {
  return sumaServicios(categoria) * 0.9;
}

function serviciosEnRango(categoria, min, max) {
  const resultado = categoria.servicios.filter((s) => s.precio >= min && s.precio <= max);
  for (const sub of categoria.subcategorias) {
    resultado.push(...serviciosEnRango(sub, min, max));
  }
  return resultado;
}

module.exports = {
  catalogo: catalogo,
  contarServicios: contarServicios,
  listarCatalogo: listarCatalogo,
  profundidad: profundidad,
  buscarServicio: buscarServicio,
  rutaDeServicio: rutaDeServicio,
  sumaServicios: sumaServicios,
  precioPaquete: precioPaquete,
  serviciosEnRango: serviciosEnRango
};