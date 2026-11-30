const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");
const modulo = require("./src/dominio/catalogo");

const catalogo = modulo.catalogo;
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


console.log("  PATITAS v1.0 · DEMOSTRACIÓN");


console.log("");
console.log("1. CATÁLOGO DE SERVICIOS");
console.log("----------------------------------------------");
modulo.listarCatalogo(catalogo);
console.log(`Servicios: ${modulo.contarServicios(catalogo)} · Niveles: ${modulo.profundidad(catalogo)}`);


const recepcion = new Recepcion();
const editor = new Editor();
const atenciones = [];
const eventos = [];
let siguienteLlegada = 0;
let enConsulta = null;
let terminadas = 0;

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
      eventos.push(`${aHora(minuto)} · ERROR: la atención de ${turno.mascota} se registró en ${mascotaRegistrada}.`);
      editor.deshacer();
      eventos.push(`${aHora(minuto)} · Deshacer: se quitó del historial de ${mascotaRegistrada}.`);
      editor.agregar(turno.mascota, atencion);
      eventos.push(`${aHora(minuto)} · Se registró en ${turno.mascota}.`);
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
console.log("2. SIMULACIÓN DE LA MAÑANA (urgencias primero, 20 min por atención)");
console.log("----------------------------------------------");
let orden = 1;
let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;
for (const a of atenciones) {
  console.log(`${orden}. ${a.turno.mascota} (${a.turno.tipo}) · llegó ${aHora(a.turno.horaLlegada)} · atendida ${aHora(a.inicio)} · espera ${a.espera} min`);
  orden += 1;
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
console.log(`Espera promedio de urgencias: ${promedioUrgencias} min`);
console.log(`Espera promedio de generales: ${promedioGenerales} min`);
recepcion.llamarSiguiente();   


console.log("");
console.log("3. CORRECCIÓN CON DESHACER Y REHACER");
console.log("----------------------------------------------");
for (const evento of eventos) {
  console.log(evento);
}
console.log(`Rehacer después de corregir: ${editor.rehacer()} (las acciones nuevas vacían la pila de rehacer)`);
const historialNala = editor.registro.historiales.get("Nala");
console.log(`Atenciones de Nala: ${historialNala.obtenerTamanio()}`);
editor.deshacer();
console.log(`Deshacer el último registro (Nala) → atenciones de Nala: ${historialNala.obtenerTamanio()}`);
editor.rehacer();
console.log(`Rehacer → atenciones de Nala: ${historialNala.obtenerTamanio()}`);


console.log("");
console.log("4. HISTORIALES FINALES");
console.log("----------------------------------------------");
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
console.log("5. BÚSQUEDA DE UN SERVICIO");
console.log("----------------------------------------------");
const servicio = modulo.buscarServicio(catalogo, "Gata");
const ruta = modulo.rutaDeServicio(catalogo, "Gata");
const cirugias = catalogo.subcategorias[1];
const esterilizacion = cirugias.subcategorias[0];
console.log(`Servicio: ${servicio.nombre} · $${servicio.precio}`);
console.log(`Ruta: ${ruta.join(" › ")}`);
console.log(`Paquete ${esterilizacion.nombre}: $${modulo.precioPaquete(esterilizacion)} (10 % de descuento sobre $${modulo.sumaServicios(esterilizacion)})`);
console.log(`Paquete ${cirugias.nombre}: $${modulo.precioPaquete(cirugias)} (10 % de descuento sobre $${modulo.sumaServicios(cirugias)})`);
console.log(`Servicio inexistente ("Peluquería"): ${modulo.rutaDeServicio(catalogo, "Peluquería")}`);