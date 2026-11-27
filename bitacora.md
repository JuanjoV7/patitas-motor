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

## MiniReto 2: El historial clínico como lista enlazada

### Dibujos previos: qué referencias cambian

Notación: A = vacunación, B = control de peso, C = limpieza dental. [A | ●] es un nodo con su dato y su flecha al siguiente; null es "no apunta a nadie".

#### agregarAlFinal

**Caso 1: lista vacía**
```
ANTES:    cabeza ──► null          cola ──► null            tamanio = 0
DESPUÉS:  cabeza ──► [A | null] ◄── cola                    tamanio = 1
```
Cambian: cabeza, cola y tamanio. Cabeza y cola apuntan al mismo nodo.

**Caso 2: lista con un nodo**
```
ANTES:    cabeza ──► [A | null] ◄── cola                    tamanio = 1
DESPUÉS:  cabeza ──► [A | ●] ──► [B | null] ◄── cola        tamanio = 2
```
Cambian: A.siguiente (la cola vieja apunta al nuevo), cola y tamanio. La cabeza no cambia.

**Caso 3: lista con varios nodos**
```
ANTES:    cabeza ──► [A | ●] ──► [B | null] ◄── cola                    tamanio = 2
DESPUÉS:  cabeza ──► [A | ●] ──► [B | ●] ──► [C | null] ◄── cola        tamanio = 3
```
Cambian: B.siguiente, cola y tamanio. A no se toca. Son las mismas tres referencias que en el caso 2, aunque haya más nodos: no hace falta recorrer.

#### agregarAlInicio

**Caso 4: lista vacía**
```
ANTES:    cabeza ──► null          cola ──► null            tamanio = 0
DESPUÉS:  cabeza ──► [C | null] ◄── cola                    tamanio = 1
```
Cambian: el siguiente del nuevo (recibe null, lo que tenía la cabeza), cabeza, cola (porque la lista estaba vacía) y tamanio.

**Caso 5: lista con un nodo**
```
ANTES:    cabeza ──► [C | null] ◄── cola                    tamanio = 1
DESPUÉS:  cabeza ──► [B | ●] ──► [C | null] ◄── cola        tamanio = 2
```
Cambian: B.siguiente (apunta a la cabeza vieja), cabeza y tamanio. La cola no cambia.

**Caso 6: lista con varios nodos**
```
ANTES:    cabeza ──► [B | ●] ──► [C | null] ◄── cola                    tamanio = 2
DESPUÉS:  cabeza ──► [A | ●] ──► [B | ●] ──► [C | null] ◄── cola        tamanio = 3
```
Cambian: A.siguiente, cabeza y tamanio. La cola no cambia.

#### Resumen: qué referencias toca cada operación

| Operación | Lista vacía | Con uno o más nodos |
|---|---|---|
| agregarAlFinal | cabeza, cola y tamanio | siguiente de la cola vieja, cola y tamanio |
| agregarAlInicio | siguiente del nuevo, cabeza, cola y tamanio | siguiente del nuevo, cabeza y tamanio |

Al final se toca la cola; al inicio se toca la cabeza. Solo la lista vacía obliga a tocar las dos.

### Complejidad de cada método

n = número de nodos de la lista.

| Método | Tiempo | Memoria adicional | Justificación |
|---|---|---|---|
| constructor | O(1) | O(1) | Tres asignaciones. |
| agregarAlFinal | O(1) | O(1) | No tiene ciclos: usa la referencia a la cola y cambia siempre las mismas referencias. Crea un solo nodo. |
| agregarAlInicio | O(1) | O(1) | No tiene ciclos: usa la referencia a la cabeza. Crea un solo nodo. |
| recorrer | O(n) | O(1) | Un while que pasa por cada nodo una vez y ejecuta el callback n veces. No guarda nada. |
| aArreglo | O(n) | O(n) | Un while que pasa por los n nodos y guarda n datos en un arreglo nuevo. |
| estaVacia | O(1) | O(1) | Compara la cabeza con null. |
| obtenerTamanio | O(1) | O(1) | Lee la propiedad tamanio, que se actualiza en cada inserción. |

Sin la referencia a la cola, agregarAlFinal tendría que recorrer la lista hasta el último nodo y sería O(n). Con la cola es O(1). La complejidad de recorrer supone que el callback es O(1).