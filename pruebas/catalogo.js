const modulo = require("../src/dominio/catalogo");
const catalogo = modulo.catalogo;


console.log(modulo.contarServicios(catalogo));                  // 9
console.log(modulo.profundidad(catalogo));                      // 3
console.log(modulo.contarServicios(catalogo.subcategorias[1])); // 3 
modulo.listarCatalogo(catalogo);


const especializada = catalogo.subcategorias[0].subcategorias[0];
especializada.subcategorias.push({
  nombre: "Oftalmología",
  servicios: [{ nombre: "Examen de fondo de ojo", precio: 120000 }],
  subcategorias: []
});

console.log("--- Después de agregar Oftalmología ---");
console.log(modulo.contarServicios(catalogo));                  // 10
console.log(modulo.profundidad(catalogo));                      // 4
modulo.listarCatalogo(catalogo);