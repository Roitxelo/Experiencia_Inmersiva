# Cotas y bases para el mapa · v3

Sustituye a [03_cotas_y_mapa.md](03_cotas_y_mapa.md) para la v3 (ese archivo se conserva). Resuelve C01–C05, C09–C11, C15, C16 y C20 de la [lista unificada](10_lista_unificada_v3.md).

Las medidas van en **cm reales** y, entre paréntesis, en **metros percibidos** (×15). Esto es un **croquis**: el mapa medido se dibuja tras la fase 0. Las **relaciones y los límites** (apartados 4 y 5) son obligatorios. Las cifras exactas se pueden ajustar si los respetan.

---

## 1. Convenciones

- **Escala:** el jugador mide 12 cm (1,80 m) y tiene los ojos a unos 11 cm (1,65 m). Todo es ×15.
- **Masa ficticia del jugador:** unos 20 g (67,5 kg / 15³). No equivale a su fuerza.
- **Unidades de la escena:** 1 unidad = 1 m percibido. El taller se modela a ×15 y el rig del jugador no se escala.
- **Física:** g = 9,8 m/s² **en metros percibidos**. Todo cae y oscila como si el mundo fuera de tamaño humano. Es la convención del "mundo gigante", y hace legibles el péndulo y las caídas (C04).
- **Salto (fijo y de juego):** altura máxima **1,0 m** (6,7 cm reales), alcance máximo a nivel **1,8 m** (12 cm reales) a 2 m/s.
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

**Pila de libros (bajada):** es independiente y está adosada a la cara del pasillo. Siete libros escalonados llevan de 43 a 0 cm.

## 4. Límites que garantizan que no hay atajos

| Desnivel o hueco | Medida | Límite | ¿Se puede saltar? |
|---|---|---|---|
| Muros del rincón | 9 cm | altura de salto 6,7 | No |
| Cartón casi vertical | pared | — | No (demasiado empinado) |
| Suelo → mesa baja | 25 cm | 6,7 | No |
| Hueco mesa baja ↔ repisa | 20 cm | alcance de salto 12 | No: hace falta la regla |
| Repisa → primer cajón cerrado | sin huella | — | No: hay que abrirlo |
| Cajón → cajón | 6 cm | 6,7 | Sí (es la subida) |
| Repisa → techo | 18 cm | 6,7 | No |
| Repisa o mesa baja → pila de libros | otra cara, sin superficie común | — | No |
| Suelo del pasillo → robot | 9 cm | 6,7 | No: no se puede saltar encima |
| Holgura robot ↔ pared | 1,5 cm por lado (22 cm percibidos) | diámetro del jugador 50 cm percibidos | No se pasa por el lado |
| Suelo de Z6 → tablero | 90 cm | 6,7 | No: solo con el portal |

## 5. Planta y reglas de conexión

```
 PARED ─────────────────────────────────────────────────────────────────────────────
 │ estantería (bolsa)         base de carga (pegatina)                balda (botella)
 │ ┌─────────┐ hueco ┌──────────┐┌libros┐ A ═══════ PASILLO 37 cm ═══════ B ═════ C
 │ │MESA BAJA│ regla │ CAJONERA ││ bajada│ ◄─ patrulla normal A↔B ─►      ║    charco
 │ │  Z2  ▸  │ Z3    │ Z4 · Z5  │└──────┘ ═══════════════════════════ ┌abertura┐═══
 │ └───▲─────┘ (esquina                                              │ Z6 base │
 │  cartón Z1  derecha: tiro al calzo)                               │ MESA DE │
 │ ┌───────────────────┐                                             │ TRABAJO │
 │ │ RINCÓN Z0 (muros  │                                             │ Z7 arriba│
 │ │ de 9 cm)          │                                             └─────────┘
```

1. Del rincón solo se sale por la rampa de cartón.
2. De la mesa baja solo se sale por la regla.
3. De la repisa solo se sube por los tres cajones abiertos con clavo.
4. Del techo de la cajonera solo se baja por la pila de libros, que termina en el extremo **A** del pasillo.
5. **Patrulla normal:** de A a B. El robot siempre está entre el jugador que baja y la abertura, y en B tapa la abertura antes de dar la vuelta.
6. **Recorrido largo** (tras el OFF): de A a C, pasando por delante de la abertura. La botella está sobre **C**. El robot se para en el charco de C, **más allá de la abertura**, y la deja libre (C01).
7. **Z6 no es accesible mientras el robot esté activo**, ni siquiera cuando está más allá de B en modo descontrolado. Es una condición de progreso de Roi: hay que concretar un bloqueo físico y una explicación visual. El paso del robot por B no es por sí solo una garantía. No se introduce aquí una barrera nueva como decisión aprobada.
8. La franja limpia del suelo va de A a B. La botella está más allá de su final.
9. A la mesa de trabajo solo se llega por el portal.
10. La línea de visión desde los ojos (11 cm) en Z0, Z2 y Z5 hasta la antena (120 cm) no la tapan la mesa baja ni la cajonera. Se comprueba en el mapa.
11. Z6 tiene al menos 60 × 60 cm libres delante de la mesa. Desde el fondo se ve la diana del atril con buen ángulo.

## 6. Péndulo (C04)

- Pivote en el brazo del flexo. Hilo de 20 cm (3 m percibidos) y amplitud de 20°.
- Periodo: 2π·√(3 / 9,8) ≈ **3,5 s**.
- Semiancho del balanceo: 3·sen 20° ≈ **1,03 m**. Velocidad máxima: √(2·9,8·3·(1 − cos 20°)) ≈ **1,88 m/s**.
- El borde de la bandeja está 1 m por debajo del punto más bajo de la plomada. Caída máxima: 1,18 m (extremo), en ≈ 0,49 s. Desplazamiento horizontal ≤ 1,88 × 0,49 ≈ **0,92 m**.
- Peor caso: 1,03 + 0,92 ≈ **1,95 m** desde el eje, menor que el radio de la bandeja (**2,25 m**). Corte donde corte, cae dentro. El embudo la lleva al centro.

## 7. Puntos seguros y caídas

| Punto | Dónde | Se guarda al |
|---|---|---|
| PS0 | Rincón, junto al costurero | Empezar |
| PS1 | Mesa baja, al final de la rampa | Pisar la mesa baja |
| PS2 | Junto a la montañita de clavos | Recoger los clavos |
| PS3 | Repisa | Cruzar la regla |
| PS4a–c | Tapas de los cajones 1–3 | Apoyarse en cada una |
| PS5 | Techo de la cajonera | Llegar por el tercer cajón |
| PS6 | Z6, delante de la bandejita | Llegar con el robot parado |
| PS7 | Zona segura del tablero | Salir del portal |

**Detectar una caída:** aterrizar en una superficie no autorizada para el estado actual, o caer más de un peldaño (> 6,5 cm). Se reaparece en el último punto seguro guardado. Un punto seguro solo se guarda con apoyo estable y con sus requisitos cumplidos. El suelo del pasillo es transitable; el acceso al suelo de Z6 solo se habilita con el robot definitivamente parado. PS6 solo se guarda después de cumplir esa condición. Desde el tablero, cualquier caída devuelve a PS7 (C15).

**Robot en marcha:** tocarlo devuelve a PS5.

## 8. Antes del mapa medido

- [ ] Fase 0: validar la altura y el alcance del salto, los peldaños de 0,9 m, el arco y la goma.
- [ ] Planta con medidas, respetando los apartados 4 y 5.
- [ ] Corte de alturas con el apartado 3.
- [ ] Colisionadores de caída y 10 puntos seguros.
- [ ] Líneas de visión hacia la antena desde Z0, Z2 y Z5.

**Decisión sobre el final (Roi, 30/11/2026):** al alcanzar la bandeja, la plomada se asienta mediante animación controlada sobre el pulsador durante al menos 1 s. Esta garantía de contacto no valida por sí sola las trayectorias de llegada calculadas en §6.
