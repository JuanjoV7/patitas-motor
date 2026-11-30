const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const vacunacion = { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 };
const control = { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const limpieza = { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };

// agregarAlFinal (lista vacía, un nodo y varios nodos)
const alFinal = new ListaEnlazada();
console.log(alFinal.estaVacia(), alFinal.cabeza, alFinal.cola, alFinal.obtenerTamanio());  

// lista vacía
alFinal.agregarAlFinal(vacunacion);
console.log(alFinal.aArreglo().map(a => a.motivo));   
console.log(alFinal.cabeza === alFinal.cola, alFinal.cabeza.dato === vacunacion, alFinal.tamanio, alFinal.aArreglo().length);   

// un nodo
alFinal.agregarAlFinal(control);
console.log(alFinal.aArreglo().map(a => a.motivo));  
console.log(alFinal.cabeza.dato === vacunacion, alFinal.cola.dato === control, alFinal.tamanio, alFinal.aArreglo().length);   

// varios nodos
alFinal.agregarAlFinal(limpieza);
console.log(alFinal.aArreglo().map(a => a.motivo));   
console.log(alFinal.cabeza.dato === vacunacion, alFinal.cola.dato === limpieza, alFinal.tamanio, alFinal.aArreglo().length);   
console.log(alFinal.estaVacia());   

// agregarAlInicio (lista vacía, un nodo y varios nodos)
const alInicio = new ListaEnlazada();
console.log(alInicio.estaVacia(), alInicio.cabeza, alInicio.cola, alInicio.obtenerTamanio());   

// lista vacía
alInicio.agregarAlInicio(limpieza);
console.log(alInicio.aArreglo().map(a => a.motivo));   
console.log(alInicio.cabeza === alInicio.cola, alInicio.cabeza.dato === limpieza, alInicio.tamanio, alInicio.aArreglo().length);   

// un nodo
alInicio.agregarAlInicio(control);
console.log(alInicio.aArreglo().map(a => a.motivo));   
console.log(alInicio.cabeza.dato === control, alInicio.cola.dato === limpieza, alInicio.tamanio, alInicio.aArreglo().length);   

// varios nodos
alInicio.agregarAlInicio(vacunacion);
console.log(alInicio.aArreglo().map(a => a.motivo));  
console.log(alInicio.cabeza.dato === vacunacion, alInicio.cola.dato === limpieza, alInicio.tamanio, alInicio.aArreglo().length);  

// recorrer con un callback: imprime cada atención y suma su costo
let costoTotal = 0;
alInicio.recorrer(a => {
  console.log(a.fecha, a.motivo);
  costoTotal += a.costo;
});
console.log(costoTotal);  