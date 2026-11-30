const Cola = require("../src/estructuras/Cola");

const turnos = [];
for (let i = 1; i <= 100000; i++) {
  turnos.push({ mascota: `Mascota ${i}`, tutor: `Tutor ${i}`, horaLlegada: "08:00", motivo: "Consulta general" });
}


const cola = new Cola();
console.time("Cola: encolar 100000 turnos");
for (const turno of turnos) {
  cola.encolar(turno);
}
console.timeEnd("Cola: encolar 100000 turnos");

console.time("Cola: desencolar 100000 turnos");
while (!cola.estaVacia()) {
  cola.desencolar();
}
console.timeEnd("Cola: desencolar 100000 turnos");


const arreglo = [];
console.time("Arreglo: push 100000 turnos");
for (const turno of turnos) {
  arreglo.push(turno);
}
console.timeEnd("Arreglo: push 100000 turnos");

console.time("Arreglo: shift 100000 turnos");
while (arreglo.length > 0) {
  arreglo.shift();
}
console.timeEnd("Arreglo: shift 100000 turnos");