# Cotas y bases para el mapa

Las medidas están en **centímetros reales** y, entre paréntesis, en **metros percibidos** por el jugador (×15). Son **orientativas**: el mapa con medidas las ajustará, pero debe respetar las **relaciones** (qué está a la misma altura, qué conecta con qué y qué no se puede atravesar).

Resuelve E01, E02, E05, E09, E11, E15 y E31.

---

## 1. Escala

- El jugador mide **12 cm** (1,80 m percibidos). Factor **×15**.
- Su masa ficticia es de unos **20 g**, suponiendo una persona de 67,5 kg dividida por 15³ y densidad constante. La masa no determina por sí sola la fuerza que puede ejercer con las manos.
- Convención técnica: 1 unidad de renderizado = 1 m percibido; 1 cm del taller = 0,15 unidades. Cabeza y mandos conservan su seguimiento natural; no se multiplica además el rig por 15. Las pruebas deben ajustar la postura al suelo y medir las colisiones en esta misma convención.

| Objeto | Real | Percibido | Cómo describirlo |
|---|---|---|---|
| Botón de la bata | 2 cm | 30 cm | como una tapa de alcantarilla |
| Dedal | 2 cm alto | 30 cm | como una papelera |
| Aguja de coser (proyectil) | 4 cm | 60 cm | como una jabalina corta |
| Clavo (proyectil) | 3 cm | 45 cm | como una estaca |
| Clip grande abierto (arco) | ~9 cm de punta a punta | ~1,35 m | un arco corto |
| Goma elástica de mercería | ~10 cm | ~1,5 m | cuerda del arco |
| Canica | 1,6 cm | 24 cm | como un balón |
| Regla | 30 cm | 4,5 m | un puente |
| Robot aspirador | 34 × 9 cm | 5,1 × 1,35 m | un coche pequeño |
| Botellín de plástico | 15 cm | 2,25 m | un depósito |
| Plomada | 4 cm, 200 g | 60 cm | pesa unas 10 veces más que tú |
| Botón final | — | — | *"requiere una fuerza equivalente al peso de 150 g (aprox. 1,47 N)"* |

---

## 2. Alturas (corte lateral)

```
cm reales
 90 ┤                                   ┌────── MESA DE TRABAJO (Z7) ── máquina, flexo, diana en el borde
    │                                   │
 70 ┤                                   │  ← bandejita con canica 2 colgando del canto (Z6)
    │                                   │
 49 ┤             ┌──┐ alto cajonera    │
 41 ┤             │▭ │ 3 cajones de     │
 33 ┤             │▭ │ subida (Z4)  ┌▭┐ │  ← escalera de cajones abiertos (bajada, lado del robot)
 25 ┤ ┌─MESA BAJA─┤  ├─repisa────┐  │▭│ │      balda con botella a ~35 cm (Z5)
    │ │ (Z2)    ═══regla (Z3)═══ │  │▭│ │
    │ │╲ cartón │   hueco        │  │▭│ │
  0 ┼─┴─╲───────┴───(caída)──────┴──┴▭┴─┴── PASILLO DEL ROBOT (Z5) → BASE DE LA MESA (Z6)
      Z0-Z1 (rincón cerrado)
```

| Nivel | Altura real | Percibida | Qué hay |
|---|---|---|---|
| Suelo del inicio (rincón) | 0 | 0 | Z0 costurero, Z1 pie del cartón y ovillo |
| Mesa baja | 25 | 3,75 m | Z2 bolsa de clavos (encima, en una estantería a ~45 cm) |
| Repisa de la cajonera | 25 | 3,75 m | Llegada de la regla (Z3) e inicio de la subida (Z4) |
| Cajones de subida | 33 / 41 / 49 | 4,95 / 6,15 / 7,35 m | Peldaños abiertos con clavo |
| Alto de la cajonera | 49 | 7,35 m | Punto seguro frente al robot (Z5) |
| Balda de la botella | ~35 | 5,25 m | Sobre el final del recorrido largo del robot |
| Suelo del pasillo | 0 | 0 | Robot (Z5) y base de la mesa (Z6) |
| Bandejita de la canica 2 | ~70 | 10,5 m | Cuelga del canto del tablero, sobre una esponja |
| Tablero de la mesa de trabajo | 90 | 13,5 m | Diana, zona segura, máquina, flexo (Z7) |

**Cajonera:** dos módulos apilados. El de abajo (0–25 cm) es más ancho y su techo forma la **repisa**. El de arriba (25–49 cm) tiene los cajones.
- **Cara de la mesa baja:** tres cajones cerrados que se abren con clavo (subida).
- **Cara del robot:** cajones **ya abiertos en escalera**, unos 6 escalones de ~8 cm, desde lo alto hasta el suelo del pasillo (bajada).

**Cartón:** 50 cm. A 35°, la distancia sobre el cartón hasta el canto es 25/sen(35°) = **43,59 cm**; la base queda a 25/tan(35°) = **35,70 cm** del pie de la mesa. Sobran **6,41 cm a lo largo del cartón**, equivalentes a **3,68 cm en vertical** sobre el tablero. Se pasa al tablero en el punto de apoyo; no se camina hasta el extremo sobrante. La apertura hacia el tablero y la estabilidad del apoyo deben quedar visibles.

 Al empezar está casi vertical y sobresale unos 24 cm por encima de la mesa baja. Al tirar queda a unos 35°, frenado por un tope de madera en el suelo. Tiene un **asa** en la base, que es el blanco de la aguja con hilo.

**Regla:** 30 cm, sobre un hueco de unos 25 cm (3,75 m percibidos). El suelo del hueco es zona de caída.

---

## 3. Planta (vista desde arriba)

```
 PARED ───────────────────────────────────────────────────────────────────────
 │  estantería (bolsa de clavos)        base de carga        balda (botella)
 │  ┌───────────┐ hueco ┌──────────┐ ║═════════ PASILLO DEL ROBOT ═══════════║
 │  │ MESA BAJA │═regla═│ CAJONERA │ ║  ◄── recorrido normal (franja limpia) ─► ║·· recorrido largo
 │  │   Z2      │  Z3   │  Z4 / Z5 │ ║══════════════════════════╗           ║
 │  └─────▲─────┘       └──────────┘                            ║ MESA DE    ║
 │   cartón Z1   ovillo                                         ║ TRABAJO    ║
 │  ┌──────────────────────┐                                    ║ Z6 abajo   ║
 │  │ RINCÓN DE INICIO  Z0 │  ← cerrado por costurero, silla    ║ Z7 arriba  ║
 │  │ costurero · silla    │    con bata y caja grande          ╚════════════╝
 │  └──────────────────────┘
```

**Reglas de conexión (lo que el mapa no puede romper):**
1. Del rincón de inicio solo se sale por la rampa de cartón (E31).
2. De la mesa baja solo se sale por la regla.
3. Del alto de la cajonera solo se baja por la escalera de cajones abiertos, que llega al pasillo.
4. El pasillo es el único camino hacia la base de la mesa, y el robot ocupa todo su ancho (E11).
5. La botella está más allá del final de la franja limpia (E13).
6. A la mesa de trabajo solo se llega por el portal.
7. La máquina se ve desde el rincón de inicio, la mesa baja y lo alto de la cajonera: la mesa de trabajo es el mueble más alto y el flexo la ilumina.

---

## 4. Puntos seguros y zonas de caída

Si caes fuera del recorrido: fundido de 0,5 s y reapareces en el último punto seguro alcanzado. Caer un solo peldaño (≤ 8 cm) entre superficies autorizadas es un paso normal; fuera de ellas activa recuperación.

| Punto seguro | Dónde | Se guarda al |
|---|---|---|
| PS0 | Rincón de inicio, junto al costurero | Empezar |
| PS1 | Alto de la rampa, en la mesa baja | Pisar la mesa baja |
| PS2 | Junto a la montañita de clavos | Recoger los clavos |
| PS3 | Repisa de la cajonera | Cruzar la regla |
| PS4a–c | Cada cajón de subida | Pisarlo |
| PS5 | Alto de la cajonera | Llegar arriba |
| PS6 | Base de la mesa, delante de la bandejita | Llegar con el robot parado |
| PS7 | Zona segura del tablero, mirando a la máquina | Salir del portal |

| Zona de caída | Reapareces en |
|---|---|
| Suelo alrededor de la mesa baja y bajo la regla | El último punto entre PS1 y PS3 |
| Suelo junto a la cara de subida de la cajonera | El último cajón alcanzado o PS3 |
| Pasillo, con el robot en marcha | PS5 (igual que si el robot te alcanza) |
| Suelo desde el tablero de la mesa de trabajo | PS7 |

---

## 5. Lo que debe salir de aquí para el mapa

- [ ] Plano de planta con medidas, respetando las reglas de conexión del apartado 3.
- [ ] Corte de alturas con las cotas del apartado 2.
- [ ] Posición de los **10 puntos seguros** (PS0–PS7, con PS4a, PS4b y PS4c) y los colisionadores de caída.
- [ ] Líneas de visión hacia la máquina desde Z0, Z2 y Z5.
- [ ] Lista de modelos 3D a partir de la [guía corregida](06_guia_objetos_corregida.md).

## 6. Resultado de la comprobación de cotas de Codex

- 8 cm por peldaño = **1,20 m percibidos**, no un escalón ordinario. Faltan profundidad, anchura, desplazamiento lateral, volumen libre para la cabeza y parámetros de salto. Seis bajadas exactas de 8 cm suman 48 cm: desde 49 cm hace falta cerrar el centímetro restante (por ejemplo, primer desnivel de 9 cm y cinco de 8). No se fija esa alternativa sin validar el diseño de la bajada.
- La regla de 30 cm sobre un hueco de 25 deja solo **2,5 cm de apoyo por extremo** si está centrada. Falta su anchura y cómo queda estable tras salir el calzo. No se garantiza aún que se pueda cruzar sin atravesar el volumen de la cajonera.
- El robot de 34 cm necesita un pasillo **mayor de 34 cm** para circular con holgura. Falta fijar qué impide pasar a una persona de 12 cm, saltarlo o rodearlo; y cómo queda paso cuando se detiene. Ocupar todo el ancho no basta para garantizar ambas cosas.
- El rincón inicial, la rampa con base a 35,70 cm, la regla y las dos caras de la cajonera necesitan huellas y barreras con dimensiones: la planta es un esquema, aún no una prueba de ausencia de atajos.
- La excepción de caída ≤8 cm solo se aplica entre superficies autorizadas del recorrido. No convierte el suelo fuera del recorrido en zona válida. Un punto seguro solo se registra con apoyo estable en su plataforma, con sus requisitos de acceso satisfechos; nunca por rozar un volumen desde un salto. PS5 requiere llegar por los tres cajones; PS6 requiere robot detenido; PS7 requiere el salto de canicas. Caer no desbloquea el siguiente punto seguro. Los cajones que se cierran no registran puntos seguros.
- La visibilidad desde Z0 debe probarse con los ojos a aproximadamente 12 cm: el tablero a 90 cm puede ocultar la máquina aunque el flexo sobresalga. Ver una luz no equivale a ver la máquina.
- Para la plomada falta altura del pivote, longitud del hilo, amplitud y anchura de la bandeja. La zona de recepción debe cubrir las **trayectorias después del corte**, no solo la proyección del balanceo (E06, revisión 08).
