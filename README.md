# patitas-motor

Motor de Patitas v0.1. Patitas es una clínica veterinaria de Envigado que atiende perros y gatos. Este motor guarda el historial clínico de cada mascota usando una lista enlazada construida desde cero, y genera un reporte de historiales por consola.

## Requisitos

- Node.js (versión LTS).
- No necesita instalar paquetes.

## Cómo ejecutarlo

Desde la raíz del proyecto:

| Comando | Qué hace |
|---|---|
| `node src/reporte.js` | Reporte de historiales: atenciones de cada mascota en orden, número de atenciones, costo total y última vacunación. |
| `node pruebas/nodos.js` | Nodos enlazados a mano y recorrido (MiniReto 1). |
| `node pruebas/lista.js` | Inserción al inicio y al final en los seis casos (MiniReto 2). |
| `node pruebas/casosBorde.js` | Búsqueda, inserción en medio y eliminación con sus casos borde (MiniReto 3). |

## Estructuras

| Estructura | Archivo | Qué es |
|---|---|---|
| Nodo | `src/Nodo.js` | Guarda un dato (una atención) y una referencia al siguiente nodo. |
| ListaEnlazada | `src/ListaEnlazada.js` | Lista simplemente enlazada con cabeza, cola y tamanio. Métodos: agregarAlFinal y agregarAlInicio (O(1)), recorrer, aArreglo, buscar, insertarDespuesDe y eliminar (O(n)), estaVacia y obtenerTamanio (O(1)). |
| RegistroClinico | `src/RegistroClinico.js` | Un Map que guarda una ListaEnlazada (el historial) por mascota. registrarAtencion es O(1). |

## Estructura del proyecto

```
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   ├── datos.js          # Atenciones digitalizadas de Lola, Toby y Mía
│   └── reporte.js        # Reporte de historiales
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   └── casosBorde.js
├── bitacora.md           # Diagramas, casos borde, complejidades y tabla comparativa
└── README.md
```