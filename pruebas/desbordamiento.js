const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const lista = new ListaEnlazada();
for (let i = 1; i <= 100000; i++) {
  lista.agregarAlFinal({ fecha: "01/01", motivo: `Atención ${i}`, veterinario: "Dra. Ríos", costo: 1000 });
}


console.log(lista.obtenerTamanio());           // 100000
console.log(lista.aArreglo().length);          // 100000


console.log(lista.tamanioRecursivo());         // RangeError