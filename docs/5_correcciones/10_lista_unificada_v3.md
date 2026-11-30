# Lista unificada de las revisiones de Codex y Gemini

**Fuentes:** [08_revision_codex.md](08_revision_codex.md) (Codex: E01–E31 + N01–N18) y [09_segunda_auditor_a_de_coherencia_flujo_v2.md](09_segunda_auditor_a_de_coherencia_flujo_v2.md) (Gemini: E01–E31 + G01–G13).
**Revisión:** Claude, 27/11/2026. **Resultado:** [flujo v3](11_flujo_v3.md), [guía v3](12_guia_objetos_v3.md), [cotas v3](13_cotas_y_mapa_v3.md) y [controles v3](14_controles_confort_interfaz_v3.md). La v2 (03–06) no se modifica.

Los dos informes coinciden en casi todo. Se unen aquí en 23 puntos **C01–C23**, sin duplicados. Cada punto indica de qué hallazgos viene.

**Valoración:** *Real*, *Parcial* (algo real, pero exagerado o ya resuelto en parte) o *Malentendido*.
**Estado:** ✅ resuelto en v3 · 🧪 resuelto en diseño, falta probarlo en el visor · 👤 decisión o tarea de Roi. Las 5 decisiones de [`docs/6_mecanicas/fusion.md`](../6_mecanicas/fusion.md) las cerró Roi el 30/11/2026 y ya están aplicadas.

---

## 1. Lista

| ID | Problema | Viene de | Valoración | Gravedad | Estado | Solución en v3 |
|---|---|---|---|---|---|---|
| C01 | El robot parado sigue tapando el pasillo; la planta no tenía entrada a Z6 | E11, N03, G07 | Real | Crítico | ✅ | Pasillo de 37 cm para un robot de 34. **Abertura lateral** hacia Z6 a mitad del pasillo. La patrulla normal termina justo delante de la abertura; el recorrido largo pasa de largo hasta la botella. El robot se para en el charco, **más allá de la abertura**, y la deja libre. |
| C02 | Cajones de 8 cm (saltos de 1,20 m); cajones en las dos caras que chocan por dentro; tercer cajón al ras del techo | E01, N02, G02, G03 | Real | Crítico | ✅🧪 | Se mantienen **3 cajones**, pero de **6 cm** (0,9 m percibidos), en columnas escalonadas. Cada cajón abierto saca una tapa que hace de peldaño (31, 37 y 43 cm) y el techo de la cajonera está a 43 cm. Los cajones solo están en la cara de subida. La **bajada** es una **pila de libros escalonada** e independiente, adosada a la cara del pasillo. |
| C03 | El clavo empujaría la goma de borrar contra la regla y no la liberaría; apoyo de solo 2,5 cm por extremo | G04, E01 (Codex §3) | Real | Crítico | ✅ | La goma sigue siendo el **calzo**, pero **asoma por un costado** de la regla. Desde la esquina lateral de la mesa baja, el clavo la golpea de lado y la saca. El hueco baja a 20 cm, así que quedan 5 cm de apoyo por extremo. |
| C04 | La plomada conserva velocidad al cortar el hilo; un hilo de 20 cm oscila en 0,9 s, no "despacio" | E06, N11 | Real | Crítico | ✅ | **Convención de física en metros percibidos** (g = 9,8 m/s² en el mundo que ve el jugador). Con un hilo de 3 m percibidos, el periodo es de 3,5 s. Bandeja de 4,5 m percibidos de diámetro: cualquier corte cae a ≤ 1,95 m del eje, dentro del radio de 2,25 m. Cálculo en 13 §6. |
| C05 | No estaba demostrado que no hubiera atajos: faltaban los límites del salto | E09, E31, N15, Codex §3–4 | Real | Crítico | ✅🧪 | **Salto fijo:** 1,0 m de altura y 1,8 m de alcance percibidos. Toda barrera mide ≥ 8 cm reales y todo hueco que no se deba saltar mide ≥ 15 cm. Tabla de cada desnivel frente a esos límites en 13 §4. |
| C06 | Una aguja recta atada por el ojo sale del asa al tirar; faltaba qué pasa si sueltas el hilo | E02, E10, N06, G01 | Real | Moderado | ✅ | El blanco es un **ojal** pequeño en la base del cartón. El hilo va atado al **centro** de la aguja, que al tirar gira y se traba de través (efecto pasador). Si sueltas el hilo, queda colgando y lo vuelves a coger. Desaparece al formarse la rampa. |
| C07 | ¿Se puede volver por el portal después del salto? "Un solo salto" choca con "el enlace se mantiene" | E14 | Real (choque entre dos decisiones de Roi) | Moderado | ✅ | **Decidido por Roi (30/11/2026):** el portal **se apaga al llegar arriba**. Una caída desde la mesa devuelve a PS7. |
| C08 | Nada explicaba por qué solo la plomada pulsa el botón y no las manos o los clavos | E05, N12 | Real | Moderado | ✅ | El botón de seguridad pide un **peso sostenido de 150 g durante 1 s**. Un impacto breve (clavo) o el empuje del jugador (20 g) no bastan, y la ficha lo dice. |
| C09 | Plomada de 4 cm con 200 g; botón de bata comparado con una tapa de alcantarilla | G05 | Real | Menor | ✅ | La plomada pasa a **6 cm** (200 g de latón). El botón de la bata es "como un plato grande". |
| C10 | La diana "de pie y de cara al suelo" es contradictoria y obliga a disparar casi en rasante | G06 | Real | Moderado | ✅ | Diana en un **atril inclinado 45°** en el borde del tablero, mirando a Z6. Delante de la mesa quedan ≥ 50 cm libres para retroceder. |
| C11 | Desde Z0, con los ojos a 12 cm, el tablero puede tapar la máquina | N04, G13 | Real | Moderado | ✅🧪 | La máquina tiene una **antena luminosa** que sube 30 cm por encima del tablero, cerca del borde. Los muros del rincón miden 9 cm (por debajo de los ojos y por encima del salto). La línea de visión se comprueba en el mapa. |
| C12 | Goma de 10 cm entre puntas a 9 cm: queda floja | E03, N05 | Real | Menor | ✅🧪 | Cinta elástica de **7 cm** sin tensar entre puntas a 9 cm (ya pretensada). Tensado máximo de +6 cm. Se calibra en la fase 0. |
| C13 | Canica pegada detrás del clavo: el centro de masas se invierte | E04 | **Parcial** (antes *Malentendido*) | Menor | 🧪 | Se mantiene la decisión de Roi como **licencia de juego**: el clavo-canica vuela como un único objeto. Se prueba en la fase 0. |
| C14 | Controles sin cerrar: confirmar en la interfaz, X con canica, menú al mirar la muñeca, modo zurdo, de qué mano sale el rayo | E07, E24, N07, G08 | Real | Moderado | ✅ | El gatillo confirma en la interfaz. X solo cambia el *siguiente* proyectil. El menú se abre **solo con Y**. El modo zurdo es un espejo completo. El rayo sale de la mano sin arco. **Montaje por fusión** (decisión de Roi, 30/11/2026): arco 3 s, aguja con hilo 2 s, clavo-canica 2 s y luego 1 s; soltar el grip en movimiento lanza sin resolver puzles. |
| C15 | Caídas por volumen: el suelo de Z6 es zona válida y a la vez zona de caída desde Z7 | E09, G11 | Real | Moderado | ✅ | La caída se detecta por **desnivel y superficie**: aterrizar fuera del recorrido o caer más de un peldaño (6,5 cm). PS7 no se sobrescribe. |
| C16 | Escalón de 3,7 cm (55 cm percibidos) al final de la rampa | G05 §2.2 | Real | Menor | ✅ | Cabe en un peldaño (≤ 6,5 cm): se baja del extremo del cartón al tablero. |
| C17 | Munición ilimitada y proyectiles clavados sin límite | N14 | Real | Moderado | ✅ | Como máximo 24 proyectiles visibles; los más antiguos se desvanecen. La lluvia de clavos se convierte en una montañita estática. |
| C18 | Reinicio, pausa y pérdida de seguimiento sin definir | N17 | Real | Moderado | ✅ | Reinicio atómico del estado y la escala. Al perder la sesión se pausa y se vuelve al último punto seguro. |
| C19 | La fase 0 se exige antes del mapa, pero la lista decía que nada bloqueaba el mapa | E23, N18 | Real | Moderado | ✅👤 | Se distingue: el **croquis** (13) se puede hacer ya; el **mapa medido** espera a la fase 0. La fase 0 es de Roi. |
| C20 | Sin convención de unidades | N01 | Real | Moderado | ✅ | 1 unidad = 1 m percibido; taller ×15; física con g normal en esas unidades (C04). |
| C21 | Saltos verticales y mareo | E08 | Parcial | Moderado | 🧪 | Los saltos bajan a 0,9 m (C02). Viñeta, giro por pasos y salto asistido. Cualquier fundido en lugar de salto lo decide Roi tras la fase 0. |
| C22 | Correcciones de estados que Codex ya aplicó en la v2 | N08, N09, N10, N13, N16, G09, G10, G12, E12, E13, E15, E16, E22 | Real | Menor | ✅ | Se conservan tal cual en la v3: inspeccionar frente a usar, recoger frente a aparecer, cancelación atómica de canicas, objetos fuera de alcance, carrete de práctica, canicas en el mismo nivel, charco y medición de la duración. |
| C23 | Tareas fuera del flujo | E25, E28 | — | — | 👤 | Investigación con palabras de Roi; idioma de la entrega; fecha y acceso a las Quest 3. |

---

## 2. Valoraciones de la v2 que se corrigen

Los dos revisores discutieron algunas valoraciones de la lista 01. Se acepta:

| ID | Antes | Ahora | Por qué |
|---|---|---|---|
| E02 | Parcial | **Real** | Sin medidas, el cartón no se podía modelar; el enganche también fallaba. |
| E03 | Parcial | **Real** | Un clip doblado a mano no es un muelle; hizo falta la goma. |
| E04 | Malentendido | **Parcial** | Es posible como licencia de juego, pero no como física real. |
| E10 | Malentendido | **Parcial** | Es decisión de Roi, pero su coste y la falta de reutilización existen. |
| E24 | Parcial | **Real** | La prueba 3 del enunciado exige la interfaz React. |
E22 se mantiene como malentendido: los dos revisores lo aceptan.

**Malentendido de Gemini en esta ronda:** en E30 afirma que la v1 ya decía 3 hilos en los dos archivos. No es así: `docs/3_diseno/flujo_definitivo.md`, zona 2, dice "colgando de **2 hilos**" y "Cortas los 2 hilos". E30 sigue siendo real.

---

## 3. Lo que queda abierto

| Qué | Quién | Bloquea |
|---|---|---|
| Fase 0 en las Quest 3: fusión (distancia, duraciones, hápticos), arco, saltos de 0,9 m, clavo-canica, lanzar a mano | Roi + desarrollo | El mapa medido |
| E25 investigación · E28 idioma | Roi | Nada del diseño |

## 4. Aclaraciones de Roi posteriores a la revisión técnica · 30/11/2026

| Punto relacionado | Decisión y efecto sobre el estado |
|---|---|
| C01 y C05 | Z6 debe ser inaccesible hasta detener al robot; se retira la posibilidad prevista de colarse. El bloqueo físico/visual queda pendiente de concretar, por lo que no se considera validado. |
| C04 y C08 | Se aprueba el asentamiento final controlado de la plomada, manteniendo el peso sobre el botón durante 1 s. No equivale a validar la trayectoria previa. |
| C06 y C14 | Aguja con hilo accesible: recoger y reutilizar. Si es irrecuperable: acción de menú para cortar su hilo, nuevo cabo y otra fusión de 2 s. Solo una instancia activa. |
| C22 | Toda canica recuperada vuelve suelta y exige otra fusión de 1 s; se retira el clavo/chicle del conjunto recuperado sin duplicados. |

Estas decisiones actualizan 11–14 y `fusion.md`; los restantes hallazgos de la revisión técnica no se dan por resueltos mediante esta entrada.
