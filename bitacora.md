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

## MiniReto 3: Corregir el historial sin romper la cadena

### Dibujos previos: los tres casos de eliminar

A = vacunación (02/02), B = control de peso (15/03), C = limpieza dental (20/05).

**Caso 1: eliminar la cabeza (A)**
```
ANTES:    cabeza ──► [A | ●] ──► [B | ●] ──► [C | null] ◄── cola     tamanio = 3
DESPUÉS:  cabeza ──► [B | ●] ──► [C | null] ◄── cola                 tamanio = 2
```
Cambian: cabeza (pasa al siguiente de A) y tamanio. La cabeza no tiene nodo anterior, por eso es un caso aparte. Si A era el único nodo, la cola también queda en null.

**Caso 2: eliminar un nodo intermedio (B)**
```
ANTES:    cabeza ──► [A | ●] ──► [B | ●] ──► [C | null] ◄── cola     tamanio = 3
DESPUÉS:  cabeza ──► [A | ●] ──────────────► [C | null] ◄── cola     tamanio = 2
```
Cambian: A.siguiente (ahora apunta a C, lo que venía después de B) y tamanio. Hace falta el nodo anterior (A) para saltarse a B.

**Caso 3: eliminar la cola (C)**
```
ANTES:    cabeza ──► [A | ●] ──► [B | ●] ──► [C | null] ◄── cola     tamanio = 3
DESPUÉS:  cabeza ──► [A | ●] ──► [B | null] ◄── cola                 tamanio = 2
```
Cambian: B.siguiente (queda en null), cola (pasa a B) y tamanio. Para llegar a B hay que recorrer desde la cabeza, porque C no sabe quién está antes que ella.

### Pruebas de casos borde (node pruebas/casosBorde.js)

| Caso | Resultado | cabeza / cola / tamanio después |
|---|---|---|
| 1. Eliminar en una lista vacía | null, sin errores | null / null / 0 |
| 2. Eliminar el único nodo | devuelve la vacunación | null / null / 0 |
| 3. Eliminar la cabeza | devuelve la vacunación | control / limpieza / 2 |
| 4. Eliminar la cola | devuelve la limpieza | vacunación / control (siguiente = null) / 2 |
| 5. Eliminar algo que no existe | null; la lista no cambia | vacunación / control / 2 |
| 6. Insertar después de la cola | true | vacunación / limpieza (siguiente = null) / 3 |

En todos los casos tamanio coincide con la cantidad real de nodos (aArreglo().length): ninguna operación dejó nodos perdidos.

### Complejidad de cada operación

n = número de nodos de la lista.

| Método | Tiempo | Memoria adicional | Justificación |
|---|---|---|---|
| buscar | O(n) | O(1) | Recorre desde la cabeza hasta encontrar el dato. En el peor caso (es el último o no existe) pasa por los n nodos. |
| insertarDespuesDe | O(n) | O(1) | Buscar el nodo cuesta O(n); enganchar el nuevo son 2 referencias, O(1). Crea un solo nodo. |
| eliminar | O(n) | O(1) | Eliminar la cabeza es O(1) (mejor caso). Un nodo intermedio, la cola o un dato que no existe obligan a recorrer con anterior y actual: O(n) en el peor caso. |

### ¿Por qué eliminar la cola requiere recorrer la lista?

En una lista simplemente enlazada cada nodo solo conoce al siguiente, no al anterior. La lista tiene una referencia a la cola, pero para eliminarla hay que cambiar el siguiente del penúltimo nodo a null y convertirlo en la nueva cola. La cola no sabe quién está antes que ella, así que la única forma de encontrar al penúltimo es recorrer desde la cabeza hasta el nodo cuyo siguiente es la cola: O(n).

Es distinto a agregarAlFinal, que es O(1) porque solo necesita la cola misma. En una lista doblemente enlazada, donde cada nodo también apunta al anterior, eliminar la cola sí sería O(1).