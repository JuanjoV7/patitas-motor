# Patitas v1.0

Motor de la clínica veterinaria Patitas (Envigado), construido desde cero en JavaScript con Node.js. Implementa sus propias estructuras de datos (lista enlazada, cola y pila) y las usa para los historiales clínicos, la sala de espera con urgencias, el deshacer y rehacer de la recepcionista y el catálogo de servicios con categorías anidadas.

Desarrollado por Juan José Viana (JuanjoV7) en la ruta de Riwi.

## Requisitos

- Node.js (versión LTS).
- Git, para clonar el repositorio.
- No necesita instalar paquetes: no hay que ejecutar `npm install`.

## Cómo ejecutarlo

```bash
git clone https://github.com/JuanjoV7/patitas-motor.git
cd patitas-motor
node demo.js
node pruebas/todo.js
```

| Comando | Qué hace |
|---|---|
| `node demo.js` | Demostración completa en 5 secciones: catálogo, simulación de la mañana, corrección con deshacer y rehacer, historiales finales y búsqueda de un servicio con su ruta y paquete. |
| `node pruebas/todo.js` | Pruebas finales: un caso normal y uno borde de cada estructura, con OK o FALLA. |
| `node src/simulacion.js` | Simulación de la mañana sola (v0.2). |
| `node src/reporte.js` | Reporte de historiales de Lola, Toby y Mía (v0.1). |
| `node pruebas/<archivo>.js` | Pruebas de cada MiniReto: nodos, lista, casosBorde, cola, medirCola, editor, catalogo, busquedas, recursiva y desbordamiento. |

## Estructuras implementadas y su uso en Patitas

| Estructura | Archivo | Principio | Uso en Patitas |
|---|---|---|---|
| Nodo | `src/estructuras/Nodo.js` | Pieza base | Guarda un dato y la referencia al siguiente. Es la base de la lista, la cola y la pila. |
| ListaEnlazada | `src/estructuras/ListaEnlazada.js` | Secuencial | Historial clínico de cada mascota, en orden cronológico. Tiene versiones iterativas y recursivas de sus recorridos. |
| Cola | `src/estructuras/Cola.js` | FIFO | Sala de espera: el primero en llegar es el primero en ser atendido. |
| Pila | `src/estructuras/Pila.js` | LIFO | Acciones de la recepcionista: la última acción es la primera que se deshace. |
| RegistroClinico | `src/dominio/RegistroClinico.js` | Map de listas | Un historial (ListaEnlazada) por mascota. |
| Recepcion | `src/dominio/Recepcion.js` | Dos colas con prioridad | Urgencias primero; dentro de cada tipo, orden de llegada. Llamar con la sala vacía no falla. |
| Editor | `src/dominio/Editor.js` | Dos pilas | Deshacer y rehacer los registros y eliminaciones. Una acción nueva vacía la pila de rehacer. |
| catálogo | `src/dominio/catalogo.js` | Recursión sobre datos anidados | Catálogo de servicios con categorías dentro de categorías: contar, listar, profundidad, buscar, ruta, paquetes y rangos de precio. |

## Complejidad de las operaciones

n = elementos de la estructura (atenciones de un historial, turnos en una cola, acciones en una pila); en el catálogo, n = categorías + servicios.

| Estructura | Operación | Tiempo | Memoria adicional |
|---|---|---|---|
| ListaEnlazada | agregarAlFinal, agregarAlInicio | O(1) | O(1) |
| ListaEnlazada | estaVacia, obtenerTamanio | O(1) | O(1) |
| ListaEnlazada | recorrer, buscar | O(n) | O(1) |
| ListaEnlazada | aArreglo | O(n) | O(n) |
| ListaEnlazada | insertarDespuesDe | O(n) (buscar el nodo) | O(1) |
| ListaEnlazada | eliminar | O(n) (la cabeza en O(1)) | O(1) |
| ListaEnlazada | tamanioRecursivo, costoTotalRecursivo, buscarRecursivo, imprimirAlReves | O(n) | O(n) en la pila de llamadas |
| Cola | encolar, desencolar, verFrente, estaVacia, tamanio | O(1) | O(1) |
| Pila | apilar, desapilar, verTope, estaVacia, tamanio | O(1) | O(1) |
| RegistroClinico | registrarAtencion | O(1) | O(1) |
| Recepcion | registrarLlegada, llamarSiguiente, salaVacia | O(1) | O(1) |
| Editor | agregar | O(1) | O(1) |
| Editor | eliminar | O(n) | O(1) |
| Editor | deshacer, rehacer | O(n) en el peor caso (revertir puede requerir buscar en el historial) | O(1) |
| catálogo | contarServicios, profundidad, sumaServicios, precioPaquete | O(n) | O(p) en la pila de llamadas (p = niveles) |
| catálogo | buscarServicio, rutaDeServicio | O(n) en el peor caso (se detienen al encontrar) | O(p) |
| catálogo | serviciosEnRango, listarCatalogo | O(n) | O(n) para el resultado / O(p) en la pila |

## Estructura del proyecto

```
patitas-motor/
├── demo.js                     # Demostración final (v1.0)
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── catalogo.js
│   ├── datos.js                # Atenciones de Lola, Toby y Mía
│   ├── reporte.js              # Reporte de historiales (v0.1)
│   └── simulacion.js           # Simulación de la mañana (v0.2)
├── pruebas/
│   ├── todo.js                 # Pruebas finales OK/FALLA
│   └── ...                     # Pruebas de cada MiniReto
├── bitacora.md                 # Diagramas, trazas, simulación, pila de llamadas y cierre
└── README.md
```