# Cotas y bases para el mapa

**Versión:** 3 · **congelada el 30/11/2026** · vigente. **Historial:** las versiones anteriores y las revisiones están en [`4_historico`](../4_historico/README.md).  
**Documentos del diseño:** [flujo](01_flujo.md) · [objetos](02_objetos.md) · [cotas y mapa](03_cotas_y_mapa.md) · [controles e interfaz](04_controles_e_interfaz.md) · [fusión](05_fusion.md) · [decisiones](06_decisiones.md) · [implementación y fase 0](07_implementacion_fase0.md) · [índice](README.md)

Las medidas van en **cm reales** y, entre paréntesis, en **metros percibidos** (×15). Esto es un **croquis**: el mapa medido se dibuja tras la fase 0. Las **relaciones y los límites** (apartados 4 y 5) son obligatorios. Las cifras exactas se pueden ajustar si los respetan.

---

## 1. Convenciones

- **Escala:** el jugador mide 12 cm (1,80 m) y tiene los ojos a unos 11 cm (1,65 m). Todo es ×15.
- **Masa ficticia del jugador:** unos 20 g (67,5 kg / 15³). No equivale a su fuerza.
- **Unidades de la escena:** 1 unidad = 1 m percibido. El taller se modela a ×15 y el rig del jugador no se escala.
- **Física:** g = 9,8 m/s² **en metros percibidos**. Todo cae y oscila como si el mundo fuera de tamaño humano. Es la convención del "mundo gigante", y hace legibles el péndulo y las caídas (C04).
- **Salto (fijo y de juego):** altura máxima **1,0 m** (6,7 cm reales); alcance máximo **1,8 m** (12 cm) si se aterriza a la misma altura y **≈ 1,19 m** (8 cm) si se sube 0,9 m (R03).
- **Velocidad de los proyectiles:** de 8 m/s (poca tensión) a **25 m/s** (tensión máxima), proporcional al tensado, con trayectoria parabólica. Es la misma para agujas, clavos y clavo-canica (R04).
- **Peldaño:** desnivel ≤ **6,5 cm** (≈ 0,97 m) entre superficies autorizadas. Se sube saltando y se baja sin que cuente como caída. Los peldaños del recorrido miden 6–6,1 cm.

## 2. Escala de objetos

| Objeto | Real | Percibido | Cómo describirlo |
|---|---|---|---|
| Botón de la bata | 2 cm | 30 cm | como un plato grande |
| Dedal | 2 cm | 30 cm | como una papelera |
| Aguja de coser | 4 cm | 60 cm | como una jabalina corta |
| Clavo | 3 cm | 45 cm | como una estaca |
| Clip abierto (arco) | 9 cm entre puntas | 1,35 m | arco corto |
| Goma de mercería (cuerda) | 7 cm sin tensar, +6 cm de tensado máximo | 1,05 m | cuerda pretensada |
| Canica | 1,6 cm | 24 cm | como un balón |
| Regla | 30 × 4 cm | 4,5 × 0,6 m | puente estrecho |
| Robot aspirador | Ø 34 × 9 cm | Ø 5,1 × 1,35 m | coche pequeño |
| Botellín | 15 cm | 2,25 m | depósito |
| Plomada | 6 cm, 200 g | 0,9 m | pesa diez veces más que tú |
| Bandeja embudo | Ø 30 cm | Ø 4,5 m | piscina hinchable |
| Botón final | — | — | peso sostenido de 150 g durante 1 s |

## 3. Alturas

| Nivel | Real | Percibido | Qué hay |
|---|---|---|---|
| Suelo del rincón (Z0–Z1) | 0 | 0 | Costurero, cartón, ovillo |
| Muros del rincón | 9 | 1,35 m | Costurero volcado, caja y bata hasta el suelo: no se saltan y se ve por encima |
| Mesa baja (Z2) | 25 | 3,75 m | Estantería con la bolsa a ~45 cm |
| Repisa de la cajonera (Z3–Z4) | 25 | 3,75 m | Llegada de la regla |
| Tapas de los cajones abiertos | 31 / 37 / 43 | 4,65 / 5,55 / 6,45 m | Tres peldaños de 6 cm |
| Techo de la cajonera (Z5) | 43 | 6,45 m | Punto seguro frente al robot |
| Pila de libros (bajada) | 36,9 / 30,7 / 24,6 / 18,4 / 12,3 / 6,1 / 0 | — | 7 peldaños de 6,1 cm en la cara del pasillo |
| Balda de la botella | ~35 | 5,25 m | Sobre el extremo C del pasillo |
| Suelo del pasillo y de Z6 | 0 | 0 | Robot, abertura, base de la mesa |
| Bandejita de la canica 2 | ~70 | 10,5 m | Colgada del canto, sobre una esponja |
| Tablero de la mesa de trabajo (Z7) | 90 | 13,5 m | Zona segura, máquina, flexo |
| Antena luminosa de la máquina | 120 | 18 m | Referencia visible desde todo el recorrido |

**Cartón (Z1):** 50 cm. Al principio está casi vertical y sobresale unos 24 cm sobre la mesa baja. Al tirar, la base desliza hasta un tope a 35,7 cm del pie de la mesa y el cartón queda a 35°. Sobran 6,4 cm de cartón (3,7 cm en vertical) sobre el tablero: se bajan como un peldaño. Lleva un **ojal** en la base.

**Regla (Z3):** de 30 × 4 cm, sobre un hueco de **20 cm**. Quedan unos 5 cm de apoyo por extremo. De pie en la repisa, la sujeta un **calzo de goma de borrar que asoma por su costado derecho**. Desde la esquina derecha de la mesa baja, ese costado se ve y se puede golpear.

**Cajonera (Z4):** un módulo bajo de 0 a 25 cm, cuyo techo forma la **repisa** (10 cm de fondo), y encima un módulo de cajones de 25 a 43 cm, **solo con cajones en la cara de la mesa baja**. Hay tres cajones en columnas escalonadas (izquierda → centro → derecha). Cada uno saca 8 cm una tapa que hace de huella, de modo que encima de cada peldaño queda libre. La tapa del tercero queda al nivel del techo.

**Distancias entre peldaños (R03):** entre el borde de la repisa y la primera tapa, y entre cada tapa y la siguiente, hay **≤ 4 cm en horizontal** (0,6 m percibidos), por debajo del alcance de 1,19 m al subir 0,9 m. Cada tapa mide 8 × 8 cm (1,2 × 1,2 m), así que cabe el jugador (Ø 0,5 m). Encima de cada huella quedan ≥ 14 cm libres (2,1 m). **Sobre la trayectoria de cada salto** (de huella a huella) no puede haber nada por debajo de 19,5 cm sobre la huella de salida (2,9 m: cuerpo 1,8 m + salto 1 m + margen), para no chocar con la cabeza (Codex Y06).

**Pila de libros (bajada):** es independiente y está adosada a la cara del pasillo. Siete libros escalonados llevan de 43 a 0 cm. Su pie es el punto **A** del pasillo (apartado 5.1).

## 4. Límites que garantizan que no hay atajos

| Desnivel o hueco | Medida | Límite | ¿Se puede saltar? |
|---|---|---|---|
| Muros del rincón | 9 cm | altura de salto 6,7 | No |
| Cartón casi vertical | pared | — | No (demasiado empinado) |
| Desde la rampa inclinada por encima de un muro | — | — | Se puede intentar, pero aterrizar fuera del rincón no es una superficie autorizada: cuenta como caída (R05) |
| Suelo → mesa baja | 25 cm | 6,7 | No |
| Hueco mesa baja ↔ repisa | 20 cm | alcance 12 | No: hace falta la regla |
| Repisa → primer cajón cerrado | sin huella | — | No: hay que abrirlo |
| Repisa → tapa / tapa → tapa | 6 cm de alto, ≤ 4 cm de separación | 6,7 de alto, 8 de alcance al subir | Sí (es la subida) |
| Repisa → techo | 18 cm | 6,7 | No |
| Repisa, cajones o mesa baja → pila de libros | ≥ 15 cm de separación y en otra cara | alcance 12 | No |
| Suelo del pasillo → robot | 9 cm | 6,7 | No: no se puede saltar encima |
| Holgura robot ↔ pared | 1,5 cm por lado (22 cm percibidos) | diámetro del jugador 50 cm percibidos | No se pasa por el lado |
| Suelo de Z6 → tablero | 90 cm | 6,7 | No: solo con el portal |
| Objetos lanzados a mano o caídos | — | — | **No sirven de apoyo**: no son superficies pisables (R13) |

**Regla general (R05):** cada superficie tiene un estado *autorizada / no autorizada* que depende del progreso (tabla del apartado 7). Si una combinación de saltos no prevista lleva a otra superficie, el aterrizaje cuenta como caída. Así, la ausencia de atajos no depende solo de las cotas.

## 5. Planta y reglas de conexión

```
 PARED ───────────────────────────────────────────────────────────────────────────────────────
 │ estantería (bolsa)          base de carga (pegatina)                    balda (botella)
 │ ┌─────────┐ hueco ┌──────────┐┌libros┐  A        franja limpia (patrulla normal)     charco
 │ │MESA BAJA│ regla │ CAJONERA ││ bajada│  · ═══════════[ −4,55 ··· B ··· +4,55 ]═══════ ◯ ═══│ fondo
 │ │  Z2  ▸  │ Z3    │ Z4 · Z5  │└──────┘  ═══════════════════════┌abertura┐══════════════════════
 │ └───▲─────┘ (esquina                                          │ Z6 base │
 │  cartón Z1  derecha: tiro al calzo)                           │ MESA DE │
 │ ┌───────────────────┐                                         │ TRABAJO │
 │ │ RINCÓN Z0         │                                         │ Z7 arriba│
 │ └───────────────────┘                                         └─────────┘
```

### 5.1 Pasillo del robot (R01, R02)

Posiciones a lo largo del pasillo en **metros percibidos**, con el centro de la abertura en **B = 0** (entre paréntesis, cm reales).

| Elemento | Posición |
|---|---|
| A: pie de la pila de libros (zona de llegada segura) | −6,0 (−40) |
| Abertura hacia Z6 | −0,5 … +0,5 (ancho 1 m, 6,7 cm) |
| Robot | radio 2,55 m (Ø 34 cm) |
| Patrulla normal (centro del robot) | −2,0 … +2,0. El cuerpo barre −4,55 … +4,55 |
| Franja limpia | −4,55 … +4,55, de pared a pared (incluye la abertura) |
| Charco (bajo la botella) | centro +5,3, radio 0,5 (4,8 … 5,8), **fuera de la franja** |
| Recorrido descontrolado (centro) | −2,0 … +5,3, a 3 m/s |
| Parada por cortocircuito | cuando el centro llega a **+4,8** (las ruedas pisan el charco). El borde cercano del robot queda en +2,25: **la abertura queda libre** con 1,75 m de margen |
| Fondo del pasillo | +8,0 (53) |

1. Del rincón solo se sale por la rampa de cartón.
2. De la mesa baja solo se sale por la regla.
3. De la repisa solo se sube por los tres cajones abiertos con clavo.
4. Del techo de la cajonera solo se baja por la pila de libros, que llega a **A**, fuera del alcance del robot.
5. **No se puede colar nadie hacia Z6 con el robot en marcha (decisiones de Roi, 16 y 30/11/2026):** una sola regla, visible. **Pisar la franja limpia con el robot en marcha, en cualquier modo**, hace que el robot se gire, pite con luz roja y se abalance hacia el jugador (~0,4 s); después, fundido y vuelta al último punto seguro conquistado (PS5). Como la abertura está dentro de la franja, no se puede llegar a ella. Sustituye al umbral de la abertura y a la idea de que el cuerpo la tapa siempre, que no era cierta en los extremos de la patrulla (Codex Y01, Y11; Gemini H01).
6. Al pararse, la tapa del robot salta y la **canica 1 sale despedida hacia la abertura** (hacia −x) con una animación controlada. Se detiene entre +1,0 y 0, delante de la abertura y lejos del robot. El charco se puede pisar sin efecto (R01).
7. A la mesa de trabajo solo se llega por el portal.
8. La línea de visión desde los ojos (11 cm) en Z0, Z2 y Z5 hasta la antena (120 cm) no la tapan la mesa baja ni la cajonera. Se comprueba en el mapa.

### 5.2 Base de la mesa y tablero (R11, R12)

- **Z6:** al menos 60 × 60 cm (9 × 9 m) libres delante de la mesa, para disparar a la diana desde ≥ 50 cm (7,5 m).
- **Anclaje inferior (decisión de Roi, 30/11/2026):** en **cualquier punto de las patas desde el suelo hasta 12 cm** (1,8 m, la altura de los ojos). La pata se resalta suavemente al apuntarla con un clavo-canica. Al anclarse, el disco del portal (Ø 2,2 m, vertical) aparece **apoyado en el suelo** delante de la pata, bajo el punto de impacto, con ≥ 1 m libre delante. Una canica clavada por encima de 12 cm o fuera de las patas no se ancla y vuelve al cinto.
- **Diana:** Ø 20 cm (3 m) en un atril inclinado 45° en el borde del tablero. Toda la cara de corcho es un anclaje válido.
- **Salida en Z7 (PS7):** zona libre de 20 × 20 cm (3 × 3 m) delante de la diana, sobre el tablero, con al menos 40 cm (6 m) hasta la bandeja de la máquina para disparar al pestillo y al hilo sin retroceder hacia el borde (G10).
- **Tiro a la diana:** desde 7,5 m de distancia y 12,1 m por encima de la mano, hacen falta como mínimo 16,1 m/s (16,065 exactos); se diseña con margen, en torno a 18 m/s (Codex R04). Queda por debajo del máximo de 25 m/s (apartado 1) con tensión media-alta.

## 6. Péndulo (C04, R15)

- Pivote en el brazo del flexo. Hilo de 20 cm (3 m percibidos) y amplitud de 20°.
- Periodo: 2π·√(3 / 9,8) ≈ **3,5 s**.
- Semiancho del balanceo: 3·sen 20° ≈ **1,03 m**. Velocidad máxima: ≈ **1,88 m/s**.
- El borde de la bandeja está 1 m por debajo del punto más bajo de la plomada. Recalculado por fases, incluida la velocidad vertical al cortar durante la subida (Codex, X16), el punto de impacto queda como máximo a **≈ 1,39 m** del eje. Con el radio de la plomada (0,45 m), el peor caso es **≈ 1,84 m**, menor que el radio de la bandeja (**2,25 m**): cae siempre dentro.
- **Asentamiento final controlado (aprobado por Roi, 16):** cuando la plomada entra en la bandeja, una animación amortiguada la lleva rodando al centro y la deja quieta sobre el pulsador durante el segundo que exige el botón. El balanceo y el corte siguen siendo físicos.

## 7. Puntos seguros, superficies y caídas

| Punto | Dónde | Se guarda al |
|---|---|---|
| PS0 | Rincón, junto al costurero | Empezar |
| PS1 | Mesa baja, al final de la rampa | Pisar la mesa baja |
| PS2 | Junto a la montañita de clavos | Recoger los clavos |
| PS3 | Repisa | Cruzar la regla |
| PS4a–c | Tapas de los cajones 1–3 | Apoyarse en cada una |
| PS5 | Techo de la cajonera | Llegar por el tercer cajón |
| PS6 | Z6, delante de la bandejita | Llegar con el robot parado |
| PS7 | Zona segura del tablero | Completar el salto (apartado 7.2) |

### 7.1 Superficies autorizadas por progreso

| Superficie | Autorizada |
|---|---|
| Suelo del rincón, rampa | Siempre |
| Mesa baja | Tras formar la rampa |
| Regla, repisa | Tras caer la regla |
| Tapas de los cajones | Cada una, mientras está abierta |
| Techo de la cajonera, pila de libros | Tras PS4c |
| Pasillo de −6,5 a −4,8 (zona A) | Tras PS5 |
| Franja limpia (resto del pasillo), abertura y Z6 | Tras parar el robot. Antes, pisar la franja hace que el robot se abalance (apartado 5.1) |
| Tablero de la mesa de trabajo | Tras el salto |

### 7.2 Caídas y recuperación (R05, R06)

- **Cómo se mide una caída:** por la diferencia de altura entre la superficie de la que despegas y la superficie donde aterrizas, nunca desde el punto más alto del salto. Es caída si esa diferencia supera 6,5 cm (un peldaño) o si aterrizas en una superficie no autorizada.
- Se reaparece en el **último punto seguro conquistado**: guardado con apoyo estable y con sus requisitos cumplidos.
- **Robot en marcha:** pisar su franja limpia (o tocarlo) devuelve, tras su reacción, al último punto seguro conquistado. Normalmente es PS5, pero nunca un punto que no se haya conquistado legítimamente.
- **Desde el tablero,** cualquier caída devuelve a PS7.
- **El salto como transacción (R11):** se bloquean las entradas, fundido, traslado, se guarda PS7 y **después** se apaga el portal. Si se interrumpe (pérdida de sesión o de seguimiento) antes de guardar PS7, se vuelve a PS6 con el enlace intacto.

## 8. Antes del mapa medido

- [ ] Fase 0: validar la altura y el alcance del salto, los peldaños de 0,9 m con su separación, la velocidad de los proyectiles (tiro a la diana), el arco y la goma.
- [ ] Planta con medidas, respetando los apartados 4, 5 y 7.1.
- [ ] Corte de alturas con el apartado 3.
- [ ] Colisionadores de caída, superficies autorizadas y 10 puntos seguros.
- [ ] Posiciones del pasillo (5.1) con el volumen real del robot y la cápsula del jugador.
- [ ] Líneas de visión hacia la antena desde Z0, Z2 y Z5.
