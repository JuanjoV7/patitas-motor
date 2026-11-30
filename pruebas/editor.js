const Pila = require("../src/estructuras/Pila");
const Editor = require("../src/dominio/Editor");

const pila = new Pila();
console.log(pila.estaVacia(), pila.tamanio(), pila.verTope(), pila.desapilar());   // true 0 null null
pila.apilar(10);
pila.apilar(20);
pila.apilar(30);
console.log(pila.verTope(), pila.tamanio());                                       // 30 3
console.log(pila.desapilar(), pila.desapilar(), pila.desapilar(), pila.desapilar());   // 30 20 10 null
console.log(pila.estaVacia(), pila.tamanio());                                     // true 0


const A = { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 };
const B = { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const C = { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };

const editor = new Editor();
console.log(editor.deshacer(), editor.rehacer());                                  // null 


function contenido(p) {
  const acciones = [];
  let actual = p.tope;
  while (actual !== null) {
    acciones.push(actual.dato.descripcion);
    actual = actual.siguiente;
  }
  return acciones;
}


function estado(paso, esperado) {
  const historial = editor.registro.historiales.get("Lola").aArreglo().map(a => a.motivo);
  console.log(paso);
  console.log("  historial:", historial, historial.join(",") === esperado.join(",") ? "OK" : "DIFERENTE");
  console.log("  deshacer (tope primero):", contenido(editor.pilaDeshacer));
  console.log("  rehacer (tope primero):", contenido(editor.pilaRehacer));
}

editor.agregar("Lola", A);
estado("1. agregar A", ["Vacunación anual"]);

editor.agregar("Lola", B);
estado("2. agregar B", ["Vacunación anual", "Control de peso"]);

editor.eliminar("Lola", a => a.fecha === "02/02");
estado("3. eliminar A", ["Control de peso"]);

editor.deshacer();
estado("4. deshacer", ["Vacunación anual", "Control de peso"]);

editor.deshacer();
estado("5. deshacer", ["Vacunación anual"]);

editor.rehacer();
estado("6. rehacer", ["Vacunación anual", "Control de peso"]);

editor.agregar("Lola", C);
estado("7. agregar C", ["Vacunación anual", "Control de peso", "Limpieza dental"]);

console.log(editor.rehacer());                                                     // null 
estado("8. rehacer", ["Vacunación anual", "Control de peso", "Limpieza dental"]);