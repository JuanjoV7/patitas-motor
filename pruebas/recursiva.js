const RegistroClinico = require("../src/dominio/RegistroClinico");
const atenciones = require("../src/datos");

const registro = new RegistroClinico();
for (const fila of atenciones) {
  registro.registrarAtencion(fila.mascota, fila.atencion);
}

for (const par of registro.historiales) {
  const mascota = par[0];
  const historial = par[1];


  let costoIterativo = 0;
  historial.recorrer(a => {
    costoIterativo += a.costo;
  });
  const vacunaIterativa = historial.buscar(a => a.motivo === "Vacunación anual");


  const tamanioRec = historial.tamanioRecursivo();
  const costoRec = historial.costoTotalRecursivo();
  const vacunaRec = historial.buscarRecursivo(a => a.motivo === "Vacunación anual");

  console.log(mascota);
  console.log(`  tamaño:      iterativo ${historial.obtenerTamanio()} · recursivo ${tamanioRec} → ${historial.obtenerTamanio() === tamanioRec ? "OK" : "DIFERENTE"}`);
  console.log(`  costo total: iterativo ${costoIterativo} · recursivo ${costoRec} → ${costoIterativo === costoRec ? "OK" : "DIFERENTE"}`);
  console.log(`  buscar vacunación: ${vacunaIterativa === vacunaRec ? "OK" : "DIFERENTE"} (${vacunaRec === null ? "sin registro" : vacunaRec.fecha})`);
  console.log(`  buscar algo inexistente: ${historial.buscarRecursivo(a => a.motivo === "Cirugía")}`);
  console.log("  al revés:");
  historial.imprimirAlReves();
}