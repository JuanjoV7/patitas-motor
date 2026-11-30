const Nodo = require("../src/estructuras/Nodo");

const vacunacion = new Nodo({ fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
const control = new Nodo({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
const limpieza = new Nodo({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

vacunacion.siguiente = control;
control.siguiente = limpieza;
const cabeza = vacunacion;

let actual = cabeza;
while (actual != null) {
    console.log(`${actual.dato.fecha} · ${actual.dato.motivo} · ${actual.dato.veterinario} · $${actual.dato.costo.toLocaleString("es-CO")}`);
    actual = actual.siguiente;
}

let costoTotal = 0;
actual = cabeza;
while (actual != null) {
    costoTotal += actual.dato.costo;
    actual = actual.siguiente;
}

console.log(`Costo total del historial: $${costoTotal.toLocaleString("es-CO")}`);


vacunacion.siguiente = null;
console.log("Enlace perdido a propósito");
actual = cabeza;
while (actual !== null) {
  console.log(`${actual.dato.fecha} · ${actual.dato.motivo} · ${actual.dato.veterinario} · $${actual.dato.costo.toLocaleString("es-CO")}`);
  actual = actual.siguiente;
}

costoTotal = 0;
actual = cabeza;
while (actual !== null) {
  costoTotal += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`Costo total con el enlace perdido: $${costoTotal.toLocaleString("es-CO")}`);