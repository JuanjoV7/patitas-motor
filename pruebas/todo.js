const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const modulo = require("../src/dominio/catalogo");

let total = 0;
let fallas = 0;

function probar(nombre, condicion) {
  total += 1;
  if (condicion) {
    console.log(`OK    · ${nombre}`);
  } else {
    console.log(`FALLA · ${nombre}`);
    fallas += 1;
  }
}

const A = { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 };
const B = { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const C = { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };


console.log("Nodo");
const n1 = new Nodo(A);
const n2 = new Nodo(B);
n1.siguiente = n2;
probar("normal: un nodo enlazado llega al siguiente", n1.siguiente.dato === B);
probar("borde: un nodo nuevo no apunta a nadie", n2.siguiente === null);


console.log("ListaEnlazada");
const lista = new ListaEnlazada();
lista.agregarAlFinal(A);
lista.agregarAlFinal(C);
lista.insertarDespuesDe(a => a === A, B);
probar("normal: agregar e insertar en medio dejan el orden A, B, C", lista.aArreglo().map(a => a.fecha).join() === "02/02,15/03,20/05" && lista.tamanio === 3);
probar("normal: buscar encuentra la vacunación", lista.buscar(a => a.motivo === "Vacunación anual") === A);
probar("normal: versiones recursivas = iterativas", lista.tamanioRecursivo() === 3 && lista.costoTotalRecursivo() === 275000 && lista.buscarRecursivo(a => a === C) === C);
probar("borde: eliminar la cola actualiza la cola", lista.eliminar(a => a === C) === C && lista.cola.dato === B && lista.cola.siguiente === null);
probar("borde: eliminar algo que no existe devuelve null", lista.eliminar(a => a.motivo === "Cirugía") === null && lista.tamanio === 2);
const vacia = new ListaEnlazada();
probar("borde: eliminar en una lista vacía devuelve null", vacia.eliminar(a => true) === null && vacia.cabeza === null && vacia.cola === null);


console.log("Cola");
const cola = new Cola();
cola.encolar("Lola");
cola.encolar("Toby");
cola.encolar("Mía");
probar("normal: FIFO (sale primero el primero que llegó)", cola.desencolar() === "Lola" && cola.verFrente() === "Toby" && cola.tamanio() === 2);
cola.desencolar();
cola.desencolar();
probar("borde: desencolar una cola vacía devuelve null y la deja válida", cola.desencolar() === null && cola.frente === null && cola.final === null && cola.estaVacia());


console.log("Pila");
const pila = new Pila();
pila.apilar(10);
pila.apilar(20);
pila.apilar(30);
probar("normal: LIFO (sale primero el último que entró)", pila.desapilar() === 30 && pila.verTope() === 20 && pila.tamanio() === 2);
pila.desapilar();
pila.desapilar();
probar("borde: desapilar una pila vacía devuelve null", pila.desapilar() === null && pila.verTope() === null && pila.estaVacia());


console.log("RegistroClinico");
const registro = new RegistroClinico();
registro.registrarAtencion("Lola", A);
registro.registrarAtencion("Lola", B);
registro.registrarAtencion("Toby", C);
probar("normal: un historial por mascota", registro.historiales.get("Lola").obtenerTamanio() === 2 && registro.historiales.get("Toby").obtenerTamanio() === 1);
probar("borde: una mascota sin atenciones no tiene historial", registro.historiales.get("Mía") === undefined);


console.log("Recepcion");
const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "Toby", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
recepcion.registrarLlegada({ mascota: "Max", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Kira", tipo: "Urgencia" });
const ordenLlamados = [];
while (!recepcion.salaVacia()) {
  ordenLlamados.push(recepcion.llamarSiguiente().mascota);
}
probar("normal: urgencias primero y orden de llegada dentro de cada tipo", ordenLlamados.join() === "Luna,Kira,Toby,Max");
probar("borde: llamar al siguiente con la sala vacía devuelve null", recepcion.llamarSiguiente() === null);


console.log("Editor");
const editor = new Editor();
editor.agregar("Lola", A);
editor.agregar("Lola", B);
editor.eliminar("Lola", a => a === A);
editor.deshacer();
probar("normal: deshacer devuelve la atención eliminada a su lugar", editor.registro.historiales.get("Lola").aArreglo().map(a => a.fecha).join() === "02/02,15/03");
editor.rehacer();
probar("normal: rehacer vuelve a aplicar la acción", editor.registro.historiales.get("Lola").aArreglo().map(a => a.fecha).join() === "15/03");
editor.deshacer();
editor.agregar("Lola", C);
probar("borde: después de una acción nueva, rehacer no hace nada", editor.rehacer() === null);
const editorVacio = new Editor();
probar("borde: deshacer y rehacer con las pilas vacías devuelven null", editorVacio.deshacer() === null && editorVacio.rehacer() === null);


console.log("Catálogo");
const catalogo = modulo.catalogo;
const categoriaVacia = { nombre: "Vacía", servicios: [], subcategorias: [] };
probar("normal: 9 servicios y 3 niveles", modulo.contarServicios(catalogo) === 9 && modulo.profundidad(catalogo) === 3);
probar("normal: ruta de Gata", modulo.rutaDeServicio(catalogo, "Gata").join(" › ") === "Patitas › Cirugías › Esterilización › Gata");
probar("normal: paquete de Cirugías = 702000", modulo.precioPaquete(catalogo.subcategorias[1]) === 702000);
probar("normal: 5 servicios entre 80000 y 150000", modulo.serviciosEnRango(catalogo, 80000, 150000).length === 5);
probar("borde: un servicio que no existe da null", modulo.buscarServicio(catalogo, "Peluquería") === null && modulo.rutaDeServicio(catalogo, "Peluquería") === null);
probar("borde: categoría vacía", modulo.contarServicios(categoriaVacia) === 0 && modulo.profundidad(categoriaVacia) === 1 && modulo.precioPaquete(categoriaVacia) === 0);

console.log("");
console.log(`${total - fallas} de ${total} pruebas OK`);