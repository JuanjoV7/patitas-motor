const Recepcion = require("./dominio/Recepcion");
const Editor = require("./dominio/Editor");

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
const editor = new Editor();
const atenciones = [];
let siguienteLlegada = 0;
let enConsulta = null;
let terminadas = 0;

console.log("PATITAS v0.2 · MAÑANA DEL SÁBADO (un consultorio, 20 minutos por atención)");
console.log("");
console.log("EVENTOS DE LA RECEPCIÓN");

for (let minuto = llegadas[0].horaLlegada; terminadas < llegadas.length; minuto++) {

  while (siguienteLlegada < llegadas.length && llegadas[siguienteLlegada].horaLlegada === minuto) {
    recepcion.registrarLlegada(llegadas[siguienteLlegada]);
    siguienteLlegada++;
  }


  if (enConsulta !== null && minuto === enConsulta.inicio + duracionAtencion) {
    const turno = enConsulta.turno;
    const atencion = { fecha: "sábado", hora: aHora(enConsulta.inicio), motivo: turno.motivo, tipo: turno.tipo };

  
    const mascotaRegistrada = turno.mascota === "Kira" ? "Luna" : turno.mascota;
    editor.agregar(mascotaRegistrada, atencion);


    if (editor.pilaDeshacer.verTope().mascota !== turno.mascota) {
      console.log(`${aHora(minuto)} · ERROR: la atención de ${turno.mascota} se registró en ${mascotaRegistrada}. Se deshace y se registra en ${turno.mascota}.`);
      editor.deshacer();
      editor.agregar(turno.mascota, atencion);
    }

    enConsulta = null;
    terminadas++;
  }


  if (enConsulta === null && !recepcion.salaVacia()) {
    const turno = recepcion.llamarSiguiente();
    enConsulta = { turno: turno, inicio: minuto };
    atenciones.push({ turno: turno, inicio: minuto, espera: minuto - turno.horaLlegada });
  }
}

console.log("");
console.log("REPORTE DE ATENCIÓN");
let orden = 1;
for (const a of atenciones) {
  console.log(`${orden}. ${a.turno.mascota} (${a.turno.tipo}) · llegó ${aHora(a.turno.horaLlegada)} · atendida ${aHora(a.inicio)} · espera ${a.espera} min`);
  orden += 1;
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
console.log(`Espera promedio de urgencias: ${promedioUrgencias} min (${esperaUrgencias} min / ${cantidadUrgencias})`);
console.log(`Espera promedio de generales: ${promedioGenerales} min (${esperaGenerales} min / ${cantidadGenerales})`);


console.log("");
console.log("HISTORIALES ACTUALIZADOS");
let totalRegistradas = 0;
for (const par of editor.registro.historiales) {
  console.log(par[0]);
  par[1].recorrer(a => {
    console.log(`  ${a.fecha} ${a.hora} · ${a.motivo} (${a.tipo})`);
  });
  totalRegistradas += par[1].obtenerTamanio();
}
console.log(`Atenciones registradas: ${totalRegistradas} de ${llegadas.length}`);


console.log("");
console.log("VALIDACIÓN: llamar al siguiente con la sala vacía");
const resultado = recepcion.llamarSiguiente();
console.log(`Resultado: ${resultado} (sin errores)`);