const RegistroClinico = require("./dominio/RegistroClinico");
const atenciones = require("./datos");

const registro = new RegistroClinico();
for (const fila of atenciones) {
  registro.registrarAtencion(fila.mascota, fila.atencion);
}

console.log("PATITAS · HISTORIALES CLÍNICOS v0.1");
console.log("");

for (const par of registro.historiales) {
  const mascota = par[0];
  const historial = par[1];

  console.log(mascota);
  let costoTotal = 0;
  historial.recorrer(a => {
    console.log(`  ${a.fecha} · ${a.motivo} · ${a.veterinario} · $${a.costo}`);
    costoTotal += a.costo;
  });

  const vacunacion = historial.buscar(a => a.motivo === "Vacunación anual");

  console.log(`  Atenciones: ${historial.obtenerTamanio()}`);
  console.log(`  Costo total: $${costoTotal}`);
  if (vacunacion === null) {
    console.log("  Última vacunación: sin registro");
  } else {
    console.log(`  Última vacunación: ${vacunacion.fecha}`);
  }
  console.log("");
}