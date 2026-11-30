const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const vacunacion = { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 };
const control = { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const limpieza = { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };

// buscar
const historial = new ListaEnlazada();
historial.agregarAlFinal(vacunacion);
historial.agregarAlFinal(limpieza);
console.log(historial.buscar(a => a.motivo === "Vacunación anual"));   
console.log(historial.buscar(a => a.motivo === "Cirugía"));            

//en medio: 
console.log(historial.insertarDespuesDe(a => a.fecha === "02/02", control)); 
console.log(historial.aArreglo().map(a => a.fecha));                         
console.log(historial.cabeza.dato === vacunacion, historial.cola.dato === limpieza, historial.tamanio, historial.aArreglo().length);   

// intermedio: la atención registrada dos veces
historial.insertarDespuesDe(a => a.fecha === "15/03", control);
console.log(historial.aArreglo().map(a => a.fecha));                        
console.log(historial.eliminar(a => a.fecha === "15/03") === control);        
console.log(historial.aArreglo().map(a => a.fecha));                          
console.log(historial.cabeza.dato === vacunacion, historial.cola.dato === limpieza, historial.tamanio, historial.aArreglo().length);  
// eliminar en una lista vacía
const vacia = new ListaEnlazada();
console.log(vacia.eliminar(a => a.fecha === "02/02"));                        
console.log(vacia.cabeza, vacia.cola, vacia.tamanio, vacia.aArreglo().length);   

// eliminar el único nodo
const unica = new ListaEnlazada();
unica.agregarAlFinal(vacunacion);
console.log(unica.eliminar(a => a.fecha === "02/02") === vacunacion);        
console.log(unica.cabeza, unica.cola, unica.tamanio, unica.aArreglo().length);  

// eliminar la cabeza
const lista = new ListaEnlazada();
lista.agregarAlFinal(vacunacion);
lista.agregarAlFinal(control);
lista.agregarAlFinal(limpieza);
console.log(lista.eliminar(a => a.fecha === "02/02") === vacunacion);        
console.log(lista.aArreglo().map(a => a.fecha));                            
console.log(lista.cabeza.dato === control, lista.cola.dato === limpieza, lista.tamanio, lista.aArreglo().length);   

// eliminar la cola
lista.agregarAlInicio(vacunacion);
console.log(lista.eliminar(a => a.fecha === "20/05") === limpieza);         
console.log(lista.aArreglo().map(a => a.fecha));                            
console.log(lista.cola.dato === control, lista.cola.siguiente === null, lista.tamanio, lista.aArreglo().length);   

// eliminar algo que no existe
console.log(lista.eliminar(a => a.motivo === "Cirugía"));                    // null
console.log(lista.aArreglo().map(a => a.fecha));                             // [ '02/02', '15/03' ]
console.log(lista.cabeza.dato === vacunacion, lista.cola.dato === control, lista.tamanio, lista.aArreglo().length);   

// insertar después de la cola
console.log(lista.insertarDespuesDe(a => a.fecha === "15/03", limpieza));    
console.log(lista.aArreglo().map(a => a.fecha));                             
console.log(lista.cola.dato === limpieza, lista.cola.siguiente === null, lista.tamanio, lista.aArreglo().length);   