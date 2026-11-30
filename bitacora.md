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

## MiniReto 4: Patitas v0.1, historiales completos

### RegistroClinico

- Guarda un historial (ListaEnlazada) por mascota en un Map: clave = nombre de la mascota, valor = su lista. RegistroClinico no repite el código de la lista: la usa (composición).
- registrarAtencion(mascota, atencion) crea el historial si no existe y agrega la atención al final. Es O(1): has, get y set del Map no recorren nada, y agregarAlFinal es O(1) gracias a la cola.
- El reporte recorre cada historial una sola vez con recorrer: imprime cada atención y suma el costo. Totales: Lola $275000, Toby $265000, Mía $280000.
- La última vacunación se obtiene con buscar, sin índices. buscar devuelve la primera que encuentra; como cada mascota tiene una sola vacunación, también es la última. Si una mascota tuviera varias, buscar devolvería la más antigua, porque el historial está en orden cronológico.

### ListaEnlazada vs. arreglo

n = número de atenciones; k = posición buscada.

| Operación | ListaEnlazada | Arreglo | Por qué |
|---|---|---|---|
| Agregar al final | O(1) | O(1) | La lista usa la referencia a la cola. El arreglo agrega en la siguiente posición libre (push) sin mover nada. |
| Agregar al inicio | O(1) | O(n) | La lista crea el nodo y mueve la cabeza. El arreglo tiene que correr todos los elementos una posición para abrir espacio en la posición 0. |
| Acceder a la atención número k | O(n) | O(1) | La lista no tiene índices: hay que recorrer k nodos desde la cabeza. El arreglo va directo con arreglo[k]. |
| Buscar | O(n) | O(n) | Las dos recorren elemento por elemento hasta encontrarlo; en el peor caso, todos. |
| Eliminar la primera | O(1) | O(n) | La lista solo hace cabeza = cabeza.siguiente. El arreglo tiene que correr todos los demás una posición hacia adelante para llenar el hueco. |

- El material da "inserción al final O(n)" para una lista sin referencia a la cola. Con la cola, como en esta ListaEnlazada, es O(1).
- Si "eliminar la primera" se refiere a la primera atención que cumpla una condición (no a la de la posición 0), las dos estructuras son O(n), porque primero hay que buscarla.
- Conclusión: la lista enlazada gana cuando se agrega o se quita al inicio (por ejemplo, atenciones antiguas que se digitalizan desde papel). El arreglo gana cuando hay que llegar rápido a una posición. Para un historial que se recorre completo y crece por los extremos, la lista enlazada es adecuada.

# Día 2

## MiniReto 5: La sala de espera, una cola de turnos

### Estado de la cola paso a paso

Regla FIFO: el primero en llegar es el primero en ser atendido. Se encola por el final y se desencola por el frente.

```
Cola vacía:        frente ──► null          final ──► null                         tamaño = 0

encolar(Lola):     frente ──► [Lola | null] ◄── final                              tamaño = 1

encolar(Toby):     frente ──► [Lola | ●] ──► [Toby | null] ◄── final               tamaño = 2

encolar(Mía):      frente ──► [Lola | ●] ──► [Toby | ●] ──► [Mía | null] ◄── final tamaño = 3

desencolar() → Lola
                   frente ──► [Toby | ●] ──► [Mía | null] ◄── final                tamaño = 2
```

- Al encolar en una cola vacía cambian frente y final: los dos apuntan al nuevo nodo.
- Al encolar en una cola con nodos cambian el siguiente del final viejo y final. El frente no se toca.
- Al desencolar cambia solo el frente, que pasa al siguiente nodo. Lola sale primero porque llegó primero. El final no se toca, salvo que la cola quede vacía: entonces el final también pasa a null.

### Cola con nodos vs. arreglo con push y shift (node pruebas/medirCola.js)

| Operación con 100.000 turnos | Cola (nodos) | Arreglo |
|---|---|---|
| Encolar (encolar / push) | ___ ms | ___ ms |
| Desencolar (desencolar / shift) | ___ ms | ___ ms |

### Complejidad de cada operación

n = turnos en la cola.

| Operación | Cola (nodos) | Arreglo (push / shift) | Justificación |
|---|---|---|---|
| Encolar | O(1) | O(1) con push | La cola usa la referencia al final. push escribe en la siguiente posición libre sin mover nada. |
| Desencolar | O(1) | O(n) con shift | La cola solo mueve el frente al siguiente nodo. shift tiene que correr todos los elementos que quedan una posición hacia adelante para llenar la posición 0. |
| Ver el frente | O(1) | O(1) con arreglo[0] | Los dos leen el primero directamente. |
| ¿Está vacía? | O(1) | O(1) con length === 0 | Una comparación. |
| Tamaño | O(1) | O(1) con length | La cola guarda un contador; el arreglo guarda su length. |
| Atender a los n turnos | O(n) en total | O(n²) en total | n desencolar de O(1) contra n shift de O(n): el primer shift mueve n − 1 elementos, el segundo n − 2, y así: unos n² / 2 movimientos. |

### Explicación de la diferencia

- **Desencolar:** la cola con nodos no mueve ningún elemento. Solo cambia la referencia del frente. El arreglo, en cambio, guarda los elementos en posiciones seguidas, y al sacar el de la posición 0 hay que correr todos los demás una posición para que el siguiente quede en la 0. Con 100.000 turnos, atenderlos a todos con shift implica unos 5.000 millones de movimientos; con la cola, solo 100.000 cambios de referencia. Por eso desencolar con la cola tardó ___ ms y con shift ___ ms.
- **Encolar:** las dos son O(1). En la medición, push fue un poco más rápido que encolar, porque encolar crea un objeto Nodo por cada turno y push solo escribe el turno en el arreglo. Es una diferencia constante: no crece con n.
- **Memoria:** la cola con nodos usa algo más de memoria, porque cada turno va dentro de un nodo con su referencia siguiente. Es el precio de poder desencolar en O(1).
- **Conclusión:** para una sala de espera, donde se atiende siempre por el frente, la cola con nodos es la estructura adecuada.

## MiniReto 6: Urgencias primero

### Política

- Las urgencias se atienden antes que cualquier consulta general.
- Dentro de cada tipo se respeta el orden de llegada.
- Un solo consultorio; cada atención dura 20 minutos.
- Solo se puede atender a quien ya llegó.
- Decisión: si en el mismo minuto alguien llega y el consultorio queda libre, primero se registra la llegada y después se llama al siguiente.

### Cálculo a mano

Horas en minutos desde las 0:00: 8:00 = 480, 8:05 = 485, 8:10 = 490, 8:20 = 500, 8:25 = 505, 8:40 = 520, 9:00 = 540.

| Consultorio libre a las | Urgencias esperando | Generales esperando | Se atiende | Hasta |
|---|---|---|---|---|
| 8:00 | — | Toby | Toby | 8:20 |
| 8:20 | Luna (8:10) | Max (8:05), Simón (8:20) | Luna (hay urgencia) | 8:40 |
| 8:40 | Kira (8:25) | Max, Simón, Nala (8:40) | Kira (hay urgencia) | 9:00 |
| 9:00 | Rocky (llega 9:00) | Max, Simón, Nala | Rocky (hay urgencia) | 9:20 |
| 9:20 | — | Max, Simón, Nala | Max (primera general en llegar) | 9:40 |
| 9:40 | — | Simón, Nala | Simón | 10:00 |
| 10:00 | — | Nala | Nala | 10:20 |

| Orden | Mascota | Tipo | Llegada | Atención | Espera |
|---|---|---|---|---|---|
| 1 | Toby | General | 8:00 | 8:00 | 0 min |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 min |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 min |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| 5 | Max | General | 8:05 | 9:20 | 75 min |
| 6 | Simón | General | 8:20 | 9:40 | 80 min |
| 7 | Nala | General | 8:40 | 10:00 | 80 min |

- Espera promedio de urgencias: (10 + 15 + 0) / 3 = 25 / 3 ≈ 8,33 min.
- Espera promedio de generales: (0 + 75 + 80 + 80) / 4 = 235 / 4 = 58,75 min.
- Toby se atiende primero aunque es general porque a las 8:00 es el único que ha llegado.
- A las 9:00 Rocky llega justo cuando se libera el consultorio. Como primero se registra la llegada, Rocky (urgencia) pasa antes que Max, que llevaba esperando desde las 8:05.

### Comparación: programa vs. cálculo a mano (node src/simulacion.js)

| Mascota | Atención a mano | Atención programa | Espera a mano | Espera programa |
|---|---|---|---|---|
| Toby | 8:00 | 8:00 | 0 | 0 |
| Luna | 8:20 | 8:20 | 10 | 10 |
| Kira | 8:40 | 8:40 | 15 | 15 |
| Rocky | 9:00 | 9:00 | 0 | 0 |
| Max | 9:20 | 9:20 | 75 | 75 |
| Simón | 9:40 | 9:40 | 80 | 80 |
| Nala | 10:00 | 10:00 | 80 | 80 |

Promedios: urgencias 8,33 min (programa: 8.333333333333334) y generales 58,75 min en los dos.

El resultado del programa coincide con el cálculo a mano en el orden, las horas de atención, las esperas y los promedios.

Verificación de los criterios:
- Ninguna mascota se atiende antes de su llegada: ninguna espera es negativa, porque solo se puede llamar a quien ya se registró.
- Ninguna general se atiende mientras haya una urgencia esperando: Max, Simón y Nala solo se atienden después de Rocky, la última urgencia.
- Dentro de cada tipo se respeta el orden de llegada: urgencias Luna → Kira → Rocky; generales Toby → Max → Simón → Nala.

Caso que habría fallado: si en cada minuto se llamara al siguiente antes de registrar las llegadas, a las 9:00 se habría atendido a Max en lugar de Rocky (que llega justo a las 9:00), y una general habría pasado con una urgencia esperando. Por eso la simulación registra primero las llegadas y después llama.

## MiniReto 7: Deshacer y rehacer, la pila

### Pila: ¿nodos o arreglo?

Construí la Pila con nodos. Con un arreglo también sería O(1), porque push y pop trabajan al final y no mueven elementos (a diferencia de shift). Escogí nodos porque el objetivo de la semana es construir las estructuras desde cero y así se reutiliza Nodo: apilar es el mismo agregarAlInicio de la lista (el nuevo apunta al tope y pasa a ser el tope) y desapilar es eliminar la cabeza.

| Operación | Tiempo | Por qué |
|---|---|---|
| apilar | O(1) | El nuevo nodo apunta al tope y pasa a ser el tope. Sin ciclos. |
| desapilar | O(1) | El tope pasa al siguiente. Sin ciclos. Con la pila vacía devuelve null. |
| verTope | O(1) | Lee el dato del tope. |
| estaVacia | O(1) | Compara el tope con null. |
| tamanio | O(1) | Devuelve el contador cantidad. |

### Acciones reversibles

| Acción | Qué se guarda | Cómo se revierte (deshacer) | Cómo se vuelve a aplicar (rehacer) |
|---|---|---|---|
| agregar | tipo, mascota y atención | Se elimina esa misma atención (comparando la referencia con ===) | Se vuelve a registrar al final |
| eliminar | tipo, mascota, atención y la atención anterior | Se vuelve a insertar en su lugar: con agregarAlInicio si era la primera, o con insertarDespuesDe la anterior | Se vuelve a eliminar esa atención |

- Al deshacer, la acción pasa de la pila de deshacer a la de rehacer. Al rehacer, vuelve a la de deshacer.
- Regla: agregar y eliminar (acciones nuevas) vacían la pila de rehacer. Rehacer no la vacía.
- Si eliminar no encuentra la atención, no apila nada ni vacía rehacer, porque no hubo acción.

### Traza de la secuencia (node pruebas/editor.js)

A = Vacunación anual, B = Control de peso, C = Limpieza dental. Las pilas se muestran con el tope a la izquierda.

| Paso | Historial de Lola | Pila deshacer | Pila rehacer |
|---|---|---|---|
| 1. agregar A | A | agregar A | (vacía) |
| 2. agregar B | A, B | agregar B, agregar A | (vacía) |
| 3. eliminar A | B | eliminar A, agregar B, agregar A | (vacía) |
| 4. deshacer | A, B (A vuelve a su lugar, al inicio) | agregar B, agregar A | eliminar A |
| 5. deshacer | A (se quita B) | agregar A | agregar B, eliminar A |
| 6. rehacer | A, B (B se agrega de nuevo) | agregar B, agregar A | eliminar A |
| 7. agregar C | A, B, C | agregar C, agregar B, agregar A | (vacía: acción nueva) |
| 8. rehacer | A, B, C (no cambia) | agregar C, agregar B, agregar A | (vacía) |

- En los 8 pasos el historial coincide con el esperado (OK).
- Paso 8: rehacer no hace nada y devuelve null, porque agregar C vació la pila de rehacer. Ya no se puede rehacer "eliminar A".
- Deshacer y rehacer con las pilas vacías devuelven null sin errores.

## MiniReto 8: Patitas v0.2, la recepción completa

### Simulación integrada

En cada minuto de la mañana pasan tres eventos, en este orden:
1. Las mascotas que llegan se registran en la Recepcion (cola de urgencias o de generales).
2. Si la consulta en curso terminó (20 minutos después de empezar), la atención se registra en el historial de la mascota a través del Editor.
3. Si el consultorio está libre y hay alguien esperando, la Recepcion llama al siguiente (urgencias primero).

Error simulado: al terminar la consulta de Kira (9:00), la recepcionista registra la atención en Luna. La simulación revisa la última acción con verTope() de la pila de deshacer, ve que quedó en otra mascota, la deshace (solo se quita esa atención; la intoxicación de Luna se conserva) y la registra en Kira. Resultado: 7 de 7 atenciones en el historial correcto.

Validación: si se llama al siguiente con la sala vacía, la Recepcion muestra "No hay mascotas en la sala de espera" y devuelve null sin fallar. La simulación solo llama cuando hay alguien esperando, y la validación se prueba al final.

El orden de atención, las esperas y los promedios coinciden con el cálculo manual del MiniReto 6.

### Estructuras del motor

n = cantidad de elementos de la estructura (atenciones de un historial, turnos en una cola o acciones en una pila).

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
|---|---|---|---|
| Nodo | Pieza base | Guarda un dato y la referencia al siguiente. Lo usan la lista, la cola y la pila. | Crear: O(1) |
| ListaEnlazada | Secuencial | Historial clínico de cada mascota, en orden cronológico. | agregarAlFinal O(1), agregarAlInicio O(1), recorrer O(n), buscar O(n), insertarDespuesDe O(n), eliminar O(n) (la cabeza en O(1)), estaVacia y obtenerTamanio O(1) |
| RegistroClinico | Secuencial por mascota, con un Map como índice | Un historial (ListaEnlazada) por mascota. | registrarAtencion O(1) (has, get y set del Map + agregarAlFinal) |
| Cola | FIFO | Sala de espera: el primero en llegar es el primero en ser atendido. | encolar O(1), desencolar O(1), verFrente O(1), estaVacia O(1), tamanio O(1) |
| Recepcion | FIFO con prioridad (dos colas) | Urgencias antes que generales; dentro de cada tipo, orden de llegada. | registrarLlegada O(1), llamarSiguiente O(1), salaVacia O(1) |
| Pila | LIFO | Acciones para deshacer y rehacer: la última acción es la primera en deshacerse. | apilar O(1), desapilar O(1), verTope O(1), estaVacia O(1), tamanio O(1) |
| Editor | LIFO (dos pilas) | Deshacer y rehacer los registros y eliminaciones de la recepcionista. | agregar O(1); eliminar O(n); deshacer y rehacer O(n) en el peor caso, porque revertir puede requerir buscar la atención en el historial (desapilar la acción es O(1)) |

# Día 3

## MiniReto 9: El catálogo de servicios anidado

### Diseño de las funciones recursivas

Cada categoría tiene nombre, servicios y subcategorías, y las subcategorías tienen la misma forma. Por eso se puede resolver una categoría resolviendo primero sus subcategorías.

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| contarServicios(categoria) | Implícito: una categoría sin subcategorías devuelve solo la cantidad de sus servicios (el ciclo no da vueltas). | Bajar un nivel: llamar a la función con cada subcategoría. | Servicios propios + suma de lo que devuelve cada subcategoría. |
| listarCatalogo(categoria, nivel) | Implícito: una categoría sin subcategorías imprime su nombre y sus servicios y no llama más. | Llamar con cada subcategoría y nivel + 1 (un nivel más de sangría). | No devuelve un valor: el orden de impresión arma el listado (primero el nombre de la categoría, luego sus servicios, luego cada subcategoría completa). |
| profundidad(categoria) | Implícito: una categoría sin subcategorías tiene 1 nivel (el máximo se queda en 0 y se devuelve 1 + 0). | Llamar con cada subcategoría. | 1 (la categoría actual) + el máximo de las profundidades de sus subcategorías. |

En las tres funciones cada llamada recibe una subcategoría, que está un nivel más abajo, así que siempre se acerca al caso base: las categorías del último nivel no tienen subcategorías.

### Resultados (node pruebas/catalogo.js)

| Función | Catálogo original | Con Oftalmología dentro de Especializada |
|---|---|---|
| contarServicios(catalogo) | 9 | 10 |
| profundidad(catalogo) | 3 | 4 |
| listarCatalogo(catalogo) | Jerarquía completa con sangría | Aparece Oftalmología bajo Especializada, con un nivel más de sangría |

Las tres funciones se actualizaron sin cambiar su código: ninguna recorre una cantidad fija de niveles, todas bajan con la recursión hasta donde haya subcategorías.

### Traza de la pila de llamadas: contarServicios(Cirugías)

Cirugías no tiene servicios propios. Sus subcategorías son Esterilización (2 servicios) y Limpieza dental (1 servicio), y ninguna de las dos tiene subcategorías.

| Paso | Qué pasa | Pila de llamadas (tope a la derecha) |
|---|---|---|
| 1 | Se llama contarServicios(Cirugías). total = 0 (no tiene servicios). Primera subcategoría: Esterilización. | [Cirugías] |
| 2 | Se llama contarServicios(Esterilización). total = 2. No tiene subcategorías (caso base): devuelve 2. | [Cirugías, Esterilización] |
| 3 | Esterilización sale de la pila. En Cirugías: total = 0 + 2 = 2. Siguiente subcategoría: Limpieza dental. | [Cirugías] |
| 4 | Se llama contarServicios(Limpieza dental). total = 1. No tiene subcategorías (caso base): devuelve 1. | [Cirugías, Limpieza dental] |
| 5 | Limpieza dental sale de la pila. En Cirugías: total = 2 + 1 = 3. No hay más subcategorías: devuelve 3. | [Cirugías] |
| 6 | Cirugías sale de la pila. Resultado: 3. | [] |

```
ida:     contarServicios(Cirugías)
           ├─► contarServicios(Esterilización)   → devuelve 2   (caso base)
           └─► contarServicios(Limpieza dental)  → devuelve 1   (caso base)
vuelta:  Cirugías = 0 + 2 + 1 = 3
```

La pila llegó a tener como máximo 2 llamadas (Cirugías y una subcategoría), igual a la profundidad de Cirugías. Cada llamada sale de la pila cuando termina y entrega su resultado a la que la llamó: es el comportamiento LIFO de la pila.

## MiniReto 10: Buscar en profundidad, rutas y paquetes

### Diseño

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| buscarServicio | El servicio está en esta categoría: se devuelve (retorno temprano). Si no está aquí ni en ninguna subcategoría: null. | Buscar en cada subcategoría. | Devolver el primer resultado que no sea null, sin revisar las subcategorías que faltan. |
| rutaDeServicio | El servicio está aquí: [nombre de la categoría, nombre del servicio]. Si no existe: null. | Buscar la ruta en cada subcategoría. | Anteponer el nombre de esta categoría a la ruta encontrada: [categoria.nombre, ...ruta]. |
| sumaServicios (auxiliar) | Implícito: sin subcategorías, devuelve la suma de sus propios precios. | Sumar cada subcategoría. | Precios propios + suma de cada subcategoría. |
| precioPaquete (principal) | No es recursiva. | — | Llama una vez a sumaServicios y aplica el 10 % de descuento sobre el total. |
| serviciosEnRango | Implícito: sin subcategorías, devuelve sus propios servicios dentro del rango. | Buscar en cada subcategoría. | Servicios propios en el rango + los de cada subcategoría (push(...)). No se detiene antes: necesita todos. |

### Pruebas (node pruebas/busquedas.js)

| Función | Primer nivel | Nivel más profundo | No existe / vacía |
|---|---|---|---|
| buscarServicio | "Consulta general" → { precio: 60000 } | "Gata" → { precio: 280000 } | "Peluquería" → null; categoría vacía → null |
| rutaDeServicio | Patitas › Consultas › Consulta general | Patitas › Cirugías › Esterilización › Gata | "Peluquería" → null; categoría vacía → null |
| precioPaquete | Vacunas: 130000 → 117000 | Esterilización: 630000 → 567000 | Categoría vacía → 0 |
| serviciosEnRango | 40000–50000 → Rabia | 300000–400000 → Perra | 1–1000 → []; categoría vacía → [] |

- precioPaquete de Cirugías: 780000 → 702000. Del catálogo completo: 1300000 → 1170000.
- serviciosEnRango(catalogo, 80000, 150000): Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina (5).
- buscarServicio se detiene en cuanto encuentra el servicio: "Consulta general" visitó 2 de las 7 categorías, "Gata" 5 y "Peluquería" (no existe) las 7.

### El error más común: aplicar el descuento en cada llamada recursiva

Versión incorrecta: la misma suma recursiva, pero con `return suma * 0.9;` dentro de la función que se llama a sí misma.

```
Esterilización:  (280000 + 350000) × 0.9         = 567000   ← primer descuento
Limpieza dental: 150000 × 0.9                    = 135000   ← primer descuento
Cirugías:        (0 + 567000 + 135000) × 0.9     = 631800   ← segundo descuento
```

- Resultado incorrecto: 631800. Correcto: 780000 × 0.9 = 702000.
- Por qué es incorrecto: cada llamada recursiva vuelve a aplicar el 10 % sobre un valor que ya tenía descuento. Los servicios de Esterilización y Limpieza dental reciben el descuento dos veces: 780000 × 0.9 × 0.9 = 780000 × 0.81 = 631800, o sea un 19 % de descuento en vez de un 10 %. La clínica dejaría de cobrar 70200.
- Mientras más profundo está un servicio, más descuentos acumula. Con el catálogo completo, los servicios de nivel 3 reciben el descuento tres veces (0.9 × 0.9 × 0.9 = 0.729, un 27,1 %). Total incorrecto: 970380; total correcto: 1170000.
- Solución: separar la suma recursiva (sumaServicios, sin descuento) de la función principal (precioPaquete), que aplica el descuento una sola vez al final.

## MiniReto 11: El historial, de forma recursiva

### Diseño

Una lista enlazada es un nodo seguido de otra lista más pequeña (la que empieza en nodo.siguiente). Cada método recursivo usa una función auxiliar que recibe un nodo.

| Función auxiliar | Caso base | Reducción | Combinación |
|---|---|---|---|
| contarDesde(nodo) | nodo null → 0 | nodo.siguiente | 1 + contar el resto |
| sumarCostosDesde(nodo) | nodo null → 0 | nodo.siguiente | costo de este nodo + suma del resto |
| buscarDesde(nodo, condicion) | nodo null → null; si el nodo cumple → su dato (retorno temprano) | nodo.siguiente | lo que encuentre el resto |
| imprimirDesdeAlReves(nodo) | nodo null → no hace nada | nodo.siguiente | imprimir el resto primero y este nodo después (a la vuelta) |

### ¿Por qué imprimirAlReves no necesita arreglos ni pilas?

```
ida:     imprimir(A) → imprimir(B) → imprimir(C) → imprimir(null)   pila de llamadas: [A, B, C]
vuelta:  sale C e imprime C → sale B e imprime B → sale A e imprime A
```

Cada llamada queda pendiente en la pila de llamadas con su nodo, esperando a que termine la llamada de adentro. Como la pila es LIFO, la última en entrar (C, la atención más reciente) es la primera en terminar e imprimir. La pila de llamadas de JavaScript hace el trabajo que haría una Pila explícita.

### Verificación (node pruebas/recursiva.js)

Con los historiales de Lola, Toby y Mía, tamanioRecursivo, costoTotalRecursivo y buscarRecursivo dan lo mismo que obtenerTamanio, la suma con recorrer y buscar (OK en todos). Costos: Lola 275000, Toby 265000, Mía 280000. imprimirAlReves muestra cada historial de la atención más reciente a la más antigua.

### Desbordamiento con 100.000 atenciones (node pruebas/desbordamiento.js)

- obtenerTamanio() y aArreglo().length devuelven 100000.
- tamanioRecursivo() termina con: RangeError: Maximum call stack size exceeded.
- Causa: contarDesde necesita una llamada por nodo, y ninguna termina hasta llegar al null. Con 100.000 nodos son 100.001 llamadas apiladas al mismo tiempo, y la pila de llamadas de Node tiene un límite (en la prueba, esta función aguantó unos 15.000 nodos). Es la memoria O(n) de la recursión: la pila crece con el tamaño de la lista. La versión iterativa usa un while con una sola variable (memoria O(1)) y no tiene ese límite.

### Comparación iterativa vs. recursiva

n = número de atenciones del historial.

| Operación | Iterativa: tiempo | Iterativa: memoria | Recursiva: tiempo | Recursiva: memoria |
|---|---|---|---|---|
| Tamaño | O(1) con el contador tamanio (O(n) si se cuenta recorriendo) | O(1) | O(n) | O(n) en la pila de llamadas |
| Costo total | O(n) | O(1) | O(n) | O(n) en la pila de llamadas |
| Buscar | O(n) | O(1) | O(n) | O(n) en el peor caso (no está o es el último) |
| Imprimir al revés | O(n) | O(n): necesita un arreglo o una pila para guardar los datos antes de imprimirlos | O(n) | O(n) en la pila de llamadas |

En tiempo son iguales. La diferencia está en la memoria: la recursión guarda una llamada por nodo y, con listas largas, desborda la pila.

### Decisión: versión oficial de cada operación

| Operación | Versión oficial | Justificación |
|---|---|---|
| Tamaño | obtenerTamanio() (contador) | O(1) en tiempo y memoria: no recorre nada, mejor que cualquiera de las dos versiones que recorren. |
| Costo total | Iterativa (recorrer con acumulador) | Mismo tiempo que la recursiva, pero memoria O(1) y sin riesgo de desbordamiento. |
| Buscar | Iterativa (buscar, MiniReto 3) | Igual: mismo tiempo, memoria O(1) y sin límite de tamaño. |
| Imprimir al revés | Recursiva (imprimirAlReves) | Las dos versiones necesitan memoria O(n), así que la iterativa no ahorra memoria, y la recursiva es la más clara. Un historial real tiene decenas de atenciones, muy lejos del límite de la pila. Si algún día hubiera historiales con miles de atenciones, convendría la iterativa (guardar con aArreglo y recorrer el arreglo del final al inicio). |

## MiniReto 12: Patitas v1.0, lanzamiento

- demo.js muestra en 5 secciones el catálogo, la simulación de la mañana, la corrección con deshacer y rehacer, los historiales finales y la búsqueda de un servicio con su ruta y su paquete.
- src/ quedó organizado en estructuras/ (Nodo, ListaEnlazada, Cola, Pila) y dominio/ (RegistroClinico, Recepcion, Editor, catálogo), con los require actualizados.
- pruebas/todo.js: 26 de 26 pruebas OK (un caso normal y uno borde de cada estructura).

# Cierre de la semana

## Lo que construí en cada MiniReto

| # | MiniReto | Lo que construí |
|---|---|---|
| 1 | La consulta cero | Repositorio, clase Nodo y tres atenciones de Lola enlazadas a mano y recorridas con while. Diagrama y explicación del enlace perdido. |
| 2 | El historial clínico como lista | Clase ListaEnlazada con cabeza, cola y tamanio; agregarAlFinal y agregarAlInicio en O(1); recorrer, aArreglo, estaVacia y obtenerTamanio. |
| 3 | Corregir el historial | buscar, insertarDespuesDe y eliminar, con los casos borde de cabeza, cola y lista vacía. |
| 4 | Patitas v0.1 | RegistroClinico (Map de listas), reporte de historiales y tabla comparativa lista vs. arreglo. |
| 5 | La sala de espera | Clase Cola con nodos (encolar y desencolar en O(1)) y medición contra push/shift con 100.000 turnos. |
| 6 | Urgencias primero | Recepcion con dos colas y simulación de la mañana con tiempos de espera, comprobada contra el cálculo manual. |
| 7 | Deshacer y rehacer | Clase Pila con nodos y Editor con dos pilas de acciones reversibles. |
| 8 | Patitas v0.2 | Simulación integrada: recepción, historiales, corrección de un error con deshacer y validación de sala vacía. |
| 9 | El catálogo anidado | contarServicios, listarCatalogo y profundidad recursivas, con caso base implícito. |
| 10 | Rutas y paquetes | buscarServicio, rutaDeServicio, precioPaquete (descuento una sola vez) y serviciosEnRango. |
| 11 | El historial recursivo | Versiones recursivas de la lista, imprimirAlReves con la pila de llamadas, desbordamiento con 100.000 nodos y decisión de versiones oficiales. |
| 12 | Patitas v1.0 | Carpetas estructuras/ y dominio/, demo.js, pruebas/todo.js, README de producto y cierre. |

## Qué estructura elegí para cada problema y por qué

| Problema | Estructura | Por qué |
|---|---|---|
| Historial clínico de una mascota | ListaEnlazada | Crece por los extremos (atenciones nuevas al final, antiguas digitalizadas al inicio) en O(1) y se recorre completa en orden. No hace falta acceder por posición. |
| Un historial por mascota | Map (RegistroClinico) | Encontrar el historial de una mascota por su nombre es inmediato, sin recorrer las demás. |
| Sala de espera | Cola (FIFO) con nodos | El primero en llegar es el primero en ser atendido. Con nodos, desencolar es O(1); con un arreglo y shift sería O(n). |
| Urgencias primero | Dos colas (Recepcion) | Mantienen el orden de llegada dentro de cada tipo, y la prioridad es solo revisar primero la cola de urgencias. |
| Deshacer y rehacer | Dos pilas (LIFO) | La última acción es la primera que se deshace. Con nodos se reutiliza Nodo y todas las operaciones son O(1). |
| Catálogo de servicios | Recursión sobre el objeto anidado | No se sabe cuántos niveles hay: cada categoría se resuelve resolviendo sus subcategorías, con caso base implícito. |
| Recorridos del historial | Versiones iterativas (oficiales) | Mismo tiempo que las recursivas, pero memoria O(1) y sin riesgo de desbordar la pila. imprimirAlReves queda recursiva porque las dos versiones necesitan O(n) de memoria y la recursiva es más clara. |

## Conclusiones

- Una misma pieza, el Nodo, sirvió para construir la lista, la cola y la pila: la diferencia entre ellas está en por dónde se agrega y por dónde se saca.
- Cada estructura se eligió por el problema: FIFO para turnos, LIFO para deshacer, secuencial para historiales y recursión para datos anidados.
- La recursión hace el código más claro con datos anidados, pero cada llamada ocupa la pila: con estructuras muy largas conviene la versión iterativa.

## Verificación del lanzamiento

- Commit de lanzamiento: "Patitas v1.0: lanzamiento".
- Clon limpio: se clonó el repositorio en una carpeta nueva y se ejecutaron `node demo.js` y `node pruebas/todo.js` sin instalar nada. Resultado: ___ (funcionó / qué falló y cómo se corrigió).