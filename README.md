# patitas-motor

Motor de Patitas v0.2. Patitas es una clínica veterinaria de Envigado que atiende perros y gatos. El motor implementa desde cero sus estructuras de datos: listas enlazadas para los historiales clínicos, colas para la sala de espera (con urgencias primero) y pilas para deshacer y rehacer los registros de la recepcionista.

## Requisitos

- Node.js (versión LTS).
- No necesita instalar paquetes.

## Cómo ejecutarlo

Desde la raíz del proyecto:

| Comando | Qué hace |
|---|---|
| `node src/simulacion.js` | Simulación completa de la mañana del sábado: llegadas, atención con urgencias primero, registro en los historiales, corrección de un error con deshacer, reporte de atención y validación de sala vacía. |
| `node src/reporte.js` | Reporte de historiales de Lola, Toby y Mía (v0.1). |
| `node pruebas/nodos.js` | Nodos enlazados a mano y recorrido. |
| `node pruebas/lista.js` | Inserción al inicio y al final en los seis casos. |
| `node pruebas/casosBorde.js` | Búsqueda, inserción en medio y eliminación con sus casos borde. |
| `node pruebas/cola.js` | Cola de turnos: orden FIFO y cola vacía. |
| `node pruebas/medirCola.js` | Comparación de tiempos: Cola con nodos vs. arreglo con push y shift (100.000 turnos). |
| `node pruebas/editor.js` | Pila y deshacer/rehacer: la secuencia de 8 pasos. |

## Funcionalidades

- **Historiales clínicos:** cada mascota tiene su historial en una lista enlazada; se puede agregar, buscar, insertar en medio y eliminar atenciones.
- **Sala de espera:** dos colas, urgencias y generales. Las urgencias se atienden primero y dentro de cada tipo se respeta el orden de llegada. Llamar al siguiente con la sala vacía muestra un mensaje y no falla.
- **Deshacer y rehacer:** cada registro o eliminación se guarda en una pila y se puede revertir. Una acción nueva vacía la pila de rehacer.
- **Simulación:** recorre la mañana minuto a minuto y muestra el orden de atención, las horas, las esperas y los promedios.

## Estructuras

| Estructura | Archivo | Principio | Uso |
|---|---|---|---|
| Nodo | `src/Nodo.js` | — | Dato + referencia al siguiente. |
| ListaEnlazada | `src/ListaEnlazada.js` | Secuencial | Historial clínico de una mascota. |
| RegistroClinico | `src/RegistroClinico.js` | Map de listas | Un historial por mascota. |
| Cola | `src/Cola.js` | FIFO | Sala de espera. |
| Recepcion | `src/Recepcion.js` | FIFO con prioridad | Urgencias primero. |
| Pila | `src/Pila.js` | LIFO | Acciones para deshacer y rehacer. |
| Editor | `src/Editor.js` | Dos pilas | Deshacer y rehacer sobre el registro clínico. |

## Estructura del proyecto

```
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   ├── Cola.js
│   ├── Recepcion.js
│   ├── Pila.js
│   ├── Editor.js
│   ├── datos.js           # Atenciones de Lola, Toby y Mía
│   ├── reporte.js         # Reporte de historiales (v0.1)
│   └── simulacion.js      # Simulación de la mañana (v0.2)
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── casosBorde.js
│   ├── cola.js
│   ├── medirCola.js
│   └── editor.js
├── bitacora.md            # Diagramas, trazas, cálculos manuales y tabla de estructuras
└── README.md
```