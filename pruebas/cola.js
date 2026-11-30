const Cola = require("../src/estructuras/Cola");

const turnos = [
  { mascota: "Lola", tutor: "Ana Restrepo", horaLlegada: "08:00", motivo: "Control de peso" },
  { mascota: "Toby", tutor: "Carlos Gómez", horaLlegada: "08:05", motivo: "Consulta por cojera" },
  { mascota: "Mía", tutor: "Laura Pérez", horaLlegada: "08:12", motivo: "Control posquirúrgico" },
  { mascota: "Rocky", tutor: "Andrés Mejía", horaLlegada: "08:20", motivo: "Vacunación anual" },
  { mascota: "Luna", tutor: "Sofía Vélez", horaLlegada: "08:31", motivo: "Limpieza dental" }
];

const sala = new Cola();
console.log(sala.estaVacia(), sala.tamanio(), sala.verFrente(), sala.desencolar());
console.log(sala.frente, sala.final);    

for (const turno of turnos) {
    sala.encolar(turno);
}
console.log(sala.tamanio(), sala.verFrente().mascota, sala.final.dato.mascota);
console.log(sala.verFrente().mascota, sala.tamanio());

const atendidos = [];
while (!sala.estaVacia()) {
  const turno = sala.desencolar();
  console.log(`${turno.horaLlegada} · ${turno.mascota} (${turno.tutor}) · ${turno.motivo}`);
  atendidos.push(turno.mascota);
}
console.log(atendidos.join(", "));                                                  
console.log(atendidos.join(", ") === turnos.map(t => t.mascota).join(", ") ? "FIFO OK" : "ORDEN DIFERENTE");


console.log(sala.frente, sala.final, sala.tamanio(), sala.estaVacia());             
console.log(sala.desencolar(), sala.tamanio());                                    


sala.encolar(turnos[0]);
console.log(sala.verFrente().mascota, sala.final.dato.mascota, sala.tamanio());
