const Recepcion = require("./Recepcion");

const duracionAtencion = 20;


const llegadas = [
  { mascota: "Toby", tipo: "General", motivo: "Control de vacunas", horaLlegada: 8 * 60 + 0 },
  { mascota: "Max", tipo: "General", motivo: "Revisión de piel", horaLlegada: 8 * 60 + 5 },
  { mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", horaLlegada: 8 * 60 + 10 },
  { mascota: "Simón", tipo: "General", motivo: "Corte de uñas", horaLlegada: 8 * 60 + 20 },
  { mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", horaLlegada: 8 * 60 + 25 },
  { mascota: "Nala", tipo: "General", motivo: "Desparasitación", horaLlegada: 8 * 60 + 40 },
  { mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", horaLlegada: 9 * 60 + 0 }
];


function aHora(minutos) {
  const horas = Math.floor(minutos / 60);
  const resto = minutos - horas * 60;
  return `${horas}:${String(resto).padStart(2, "0")}`;
}

const recepcion = new Recepcion();
const atenciones = [];
let siguienteLlegada = 0;
let consultorioLibreDesde = llegadas[0].horaLlegada;

for (let minuto = llegadas[0].horaLlegada; atenciones.length < llegadas.length; minuto++) {

  while (siguienteLlegada < llegadas.length && llegadas[siguienteLlegada].horaLlegada === minuto) {
    recepcion.registrarLlegada(llegadas[siguienteLlegada]);
    siguienteLlegada++;
  }


  if (minuto >= consultorioLibreDesde) {
    const turno = recepcion.llamarSiguiente();
    if (turno !== null) {
      atenciones.push({ turno: turno, inicio: minuto, espera: minuto - turno.horaLlegada });
      consultorioLibreDesde = minuto + duracionAtencion;
    }
  }
}


console.log("PATITAS · MAÑANA DEL SÁBADO (un consultorio, 20 minutos por atención)");
console.log("");
for (const a of atenciones) {
  console.log(`${a.turno.mascota} (${a.turno.tipo}) · llegó ${aHora(a.turno.horaLlegada)} · atendida ${aHora(a.inicio)} · espera ${a.espera} min`);
}


let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;
for (const a of atenciones) {
  if (a.turno.tipo === "Urgencia") {
    esperaUrgencias += a.espera;
    cantidadUrgencias += 1;
  } else {
    esperaGenerales += a.espera;
    cantidadGenerales += 1;
  }
}
const promedioUrgencias = cantidadUrgencias === 0 ? 0 : esperaUrgencias / cantidadUrgencias;
const promedioGenerales = cantidadGenerales === 0 ? 0 : esperaGenerales / cantidadGenerales;

console.log("");
console.log(`Espera promedio de urgencias: ${promedioUrgencias} min (${esperaUrgencias} min / ${cantidadUrgencias})`);
console.log(`Espera promedio de generales: ${promedioGenerales} min (${esperaGenerales} min / ${cantidadGenerales})`);