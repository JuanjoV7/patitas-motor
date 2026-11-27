# Bitácora – Patitas Motor

## MiniReto 1: La consulta cero

### Diagrama de nodos y flechas

Historial de Lola, una gata de 4 años. Cada caja es un nodo [dato | siguiente]; ● es la flecha (referencia) al siguiente nodo.

```
cabeza ──► [ 02/02 Vacunación anual | ● ] ──► [ 15/03 Control de peso | ● ] ──► [ 20/05 Limpieza dental | null ]
```

### Enlace perdido a propósito

Asigné `vacunacion.siguiente = null;`. Así queda la cadena:

```
cabeza ──► [ 02/02 Vacunación anual | null ]

           [ 15/03 Control de peso | ● ] ──► [ 20/05 Limpieza dental | null ]   (ya nada llega a ellos)
```

- **Qué ocurre:** el recorrido imprime solo la vacunación y el costo total sale $85.000 en vez de $275.000.
- **Por qué:** el ciclo avanza con `actual = actual.siguiente`. En la primera vuelta ese `siguiente` es `null`, la condición `actual !== null` deja de cumplirse y el ciclo termina.
- Los otros dos nodos no se borraron: en este script siguen existiendo porque las variables `control` y `limpieza` los referencian. Pero desde la cabeza ya no hay camino para llegar a ellos. Si ninguna otra referencia los apuntara, JavaScript los liberaría y esas atenciones se perderían para siempre.
- Una lista enlazada solo conoce lo que se alcanza siguiendo las flechas desde la cabeza. Es lo que dijo la directora médica: "si alguien saca una hoja, ya no sabemos qué pasó después".