# Flujo del juego · versión 3

**Proyecto:** Experiencia inmersiva · Meta Quest 3 · WebXR + React
**Fecha:** 30/11/2026 (revisión tras los informes v3 de Gemini y Codex)
**Estado:** **propuesta, pendiente de cierre por Roi.** Parte de la [v2](05_flujo_corregido.md) (que se conserva) e incorpora las revisiones de Codex ([08](08_revision_codex.md)) y Gemini ([09](09_segunda_auditor_a_de_coherencia_flujo_v2.md)), unificadas en la [lista C01–C23](10_lista_unificada_v3.md), y la segunda ronda (Gemini G01–G10, Codex [X01–X19](15_informe_codex_v3.md)), unificada en la [revisión R01–R20](17_revision_v3_unificada.md) con las [respuestas de Roi](16_decisiones_roi_revision_v3.md). Sustituirá a `docs/3_diseno/flujo_definitivo.md` cuando Roi la cierre.
**Documentos de apoyo:** [guía v3](12_guia_objetos_v3.md) · [cotas v3](13_cotas_y_mapa_v3.md) · [controles v3](14_controles_confort_interfaz_v3.md).

**Marcas:** 👤 pendiente de una decisión de Roi · 🧪 se valida en la fase 0. La mecánica de **fusión** sigue las decisiones de Roi del 30/11/2026 en [`fusion.md`](../6_mecanicas/fusion.md).

---

## 1. Premisa

Despiertas **diminuto (12 cm)** en el **taller de un inventor**. Todo se ve **15 veces más grande**. Al fondo, sobre la mesa de trabajo, una **máquina** con una antena luminosa brilla y zumba: es la que te devolverá tu tamaño.

Para llegar a ella fabricarás un **arco** fusionando lo que encuentres en el suelo y usarás los objetos del taller a tu favor: cortar, tirar, pulsar y, al final, teletransportarte.

- **Duración objetivo:** 10–12 min. La estimación sin medir es de 10–14. Se mide primero con las zonas 0–3 y después el recorrido completo.
- **Un solo salto espacial**, al final: el portal se apaga al llegar arriba (decisión de Roi, 30/11/2026, C07).
- La antena de la máquina se ve desde el inicio, la mesa baja y lo alto de la cajonera.

---

## 2. Los cuatro objetivos

| # | Objetivo | Zonas |
|---|---|---|
| 1 | **Montar el arco** y aprender los controles | 0 – 1 |
| 2 | **Conseguir los clavos y aprender a usarlos** | 2 – 4 |
| 3 | **Detener al robot aspirador** | 5 |
| 4 | **Ascender a la máquina** y activarla | 6 – 7 |

---

## 3. Reglas del juego

### 3.1 Mecánicas

| Acción | Con qué | Se desbloquea en | Se usa en |
|---|---|---|---|
| **Cortar / perforar** | Aguja | Zona 0 | Zonas 2, 5, 6 y 7 (y pista en la 3) |
| **Tirar** | Aguja con hilo (fusión de aguja + hilo del ovillo) | Zona 1 | Solo zona 1: el ovillo no se transporta |
| **Pulsar / empujar** | Clavo | Zona 2 | Zonas 3, 4, 5 y 7 |
| **Teletransportarse** | Clavo-canica (fusión de un clavo con chicle + canica) | Zona 6 | Solo zona 6 (un salto) |

**Proyectil** es el nombre general de lo que se dispara: aguja, clavo o clavo-canica.

### 3.2 Movimiento
- **Caminar** con el joystick izquierdo, **girar por pasos** con el derecho y **saltar** con A. El salto es fijo: 1,0 m de altura y 1,8 m de alcance percibidos (C05).
- **No hay teletransporte** hasta enlazar las dos canicas.
- Viñeta y giro por pasos por defecto. Saltos asistidos, giro suave y modo sentado como opciones ([14](14_controles_confort_interfaz_v3.md)). 🧪

### 3.3 Inventario
- **Munición ilimitada** en un **carcaj** detrás del hombro. **X** elige el tipo del siguiente proyectil. Como máximo hay 24 proyectiles visibles a la vez, y los antiguos se desvanecen (C17). El clavo-canica anclado y la aguja con hilo nunca se reciclan mientras estén activos (R10).
- **Velocidad de disparo:** de 8 a 25 m/s percibidos según la tensión, con trayectoria parabólica (R04).
- **Cinto:** el arco, y las canicas en una bolsita. El arco **se enfunda al soltarlo cerca de la cadera**. Soltado en otro sitio, cae y vuelve al cinto a los 2 s (decisión de Roi); si lo vuelves a coger antes, no vuelve. **La primera vez que sostienes el arco**, una silueta discreta en la cadera enseña dónde se enfunda (Gemini H04).
- **Menú de muñeca (Y):** libreta, "Recoger canicas" (solo antes del salto), "Cortar hilo" (solo mientras la aguja con hilo está fuera de alcance; también apuntando al ovillo, que brilla) y "Volver al último punto seguro".

### 3.4 Ayudas
- Al apuntar a un objeto, **se resalta** y una **línea fina** lo une a su **nombre**.
- **B** abre su ficha, fija en el espacio a ~1 m de la vista. El rayo sale de la mano que pulsa el gatillo (salvo la que sostiene el arco) y alcanza 20 m percibidos. Se pueden inspeccionar también los objetos cuya acción aún está bloqueada o ya está resuelta. Inspeccionar no habilita la acción.

### 3.5 Fallos y caídas
- Nunca se pierde munición ni progreso. Todo puzle se puede reintentar sin límite. Lo que se abre o cae **se queda así**.
- **Caer** (aterrizar en una superficie no autorizada, o bajar más de 6,5 cm entre la superficie de despegue y la de aterrizaje) o **tocar el robot en marcha**: fundido de 0,5 s y vuelves al **último punto seguro conquistado** (C15, R05, R06).
- Abrir el menú o perder el seguimiento **interrumpe** la fusión, el tensado o el tirón sin perder nada. Al volver hacen falta entradas nuevas (R14).

### 3.6 Fusión (decisión de Roi, 30/11/2026)
Los objetos combinados se crean **fusionando**: agarras un objeto con cada mano, **juntas las manos** (a menos de 10 cm entre los puntos de unión, sin chocar los mandos) y **mantienes**. Un anillo se llena entre las manos, los objetos brillan, saltan chispas y la vibración sube en los dos mandos. Al completarse, destello y el resultado aparece en la mano del objeto base. Detalle en [`fusion.md`](../6_mecanicas/fusion.md).

| Receta | Zona | Duración | Condición |
|---|---|---|---|
| Clip + goma → **arco** | 0 | 3 s | — |
| Aguja + cabo del hilo del ovillo → **aguja con hilo** | 1 | 2 s | Tener el arco |
| Clavo con chicle + canica → **clavo-canica** | 6 | 2 s la primera vez, 1 s las siguientes | El clavo ha tocado el chicle |

- Solo funcionan estas parejas. Una pareja que no combina tiembla y suena "no encaja", sin anillo.
- Si separas las manos menos de 0,3 s no pasa nada; si las separas más, el anillo baja despacio y sigue al volver a juntarlas. Soltar cualquiera de los dos objetos cancela la fusión.
- Hacen falta las dos manos libres: el arco va colgado en el cinto.
- **Al completarse:** el resultado aparece en la mano base y la otra queda vacía. Para agarrar con ella hay que volver a pulsar (R07). El chicle pertenece al clavo que lo tocó, no al jugador (R08).
- **Lo fusionado no se desmonta a mano ni se duplica.** Si un clavo-canica falla el anclaje, se lanza a mano o se retira con "Recoger canicas", **el clavo se descarta y vuelve la canica suelta**, que hay que fusionar otra vez (decisión de Roi). Si se suelta sin disparar, sigue montado.

### 3.7 Lanzar a mano (decisión de Roi, 30/11/2026)
- Soltar un objeto pequeño con la mano en movimiento lo **lanza**; con la mano quieta, cae.
- **Lanzar a mano nunca resuelve un puzle:** lo lanzado rebota, rueda o hace ruido, pero no corta, no perfora, no pulsa y no empuja mecanismos, y **no se puede pisar** (R13). Una canica o un clavo-canica lanzados no se anclan: vuelve la canica suelta al cinto a los 2 s.
- **El arco no se lanza:** soltado lejos de la cadera, cae y vuelve al cinto.

---

## 4. Mapa lógico

```
SUELO (rincón, muros 9 cm)    MESA BAJA (25)                      CAJONERA
[0 Costurero] -> [1 Rampa] -> [2 Bolsa de clavos] -> [3 Regla] -> [repisa 25] -> [4 tres cajones: 31-37-43]
                                                                                          |
                                                                        (pila de libros, cara del pasillo)
                                                                                          v
MESA DE TRABAJO (90)                          ABERTURA       PASILLO  A ···· [robot tapa B] ···· charco (botella)
[7 Máquina y plomada] <== portal == [6 Base de la mesa] <──── B      [5 Robot: patrulla delante de B; descontrolado hasta el charco]
```

Medidas y reglas de conexión en [13](13_cotas_y_mapa_v3.md).

---

## 5. El recorrido

### Zona 0 · El costurero volcado: inicio (Objetivo 1)
**Contexto:** el inventor estaba cosiendo un botón de su bata, colgada en la silla de al lado. El costurero se volcó en el suelo y junto a él hay un clip caído del banco. Es un **rincón** cerrado por muros de 9 cm (costurero, caja y bata hasta el suelo): no se pueden saltar, pero se ve por encima. La única salida es el cartón.

1. **Fundido desde negro.** Estás entre botones como platos grandes y un dedal como una papelera. Por encima de los muros brilla la antena de la máquina.
2. **Aprendes a mirar, caminar, saltar, apuntar, inspeccionar y agarrar** con tres objetos cercanos: **acerico**, **goma elástica** y **clip**.
3. **Agarras el acerico:** las agujas pasan al carcaj.
4. **Fusionas el clip y la goma:** el clip (cerrado) en una mano y la goma en la otra; juntas las manos y mantienes **3 s**. Al acercarlos aparece sobre el clip el contorno del arco. Durante el anillo, el clip cruje y se abre solo, y la goma se estira y se engancha en sus puntas. Destello, "tuing" de goma y vibración fuerte: **ya tienes el arco** en la mano del clip.
5. **Primer disparo** a un **carrete vacío** de práctica (opcional).

*Obtienes:* arco y agujas.

### Zona 1 · La rampa de cartón (Objetivo 1)
1. Un **cartón** casi vertical, apoyado en el canto de la mesa baja, sobresale por encima como una valla. Abajo tiene un **ojal**.
2. Al pie está el **ovillo**. Con el arco montado, su ficha sugiere: *"Atado a una aguja, podrías tirar de algo."*
3. **Fusionas una aguja con el hilo** (solo puede haber una aguja con hilo a la vez): cuelgas el arco, sacas una aguja del carcaj con una mano y con la otra agarras el **cabo suelto** del ovillo. Juntas las manos y mantienes **2 s**: el hilo se anuda en el centro de la aguja. Obtienes la **aguja con hilo**, todavía unida al ovillo. Coges el arco y la encajas.
4. **Disparas al ojal:** la aguja lo atraviesa y, al tensarse el hilo, **gira y se traba de través**, como un pasador (C06).
5. **Agarras el hilo y tiras** hacia ti con un gesto firme: la base se desliza hasta un tope y el cartón queda a 35°. Si sueltas el hilo antes, queda colgando y lo vuelves a coger.

*Si la aguja con hilo se pierde* (falla y cae lejos, o la lanzas fuera de alcance): **el ovillo brilla**; apuntándolo con el gatillo, o desde el menú de muñeca, eliges **"Cortar hilo"**, que la hace desaparecer y deja un cabo nuevo en el ovillo para fusionar otra aguja. Si está cerca, basta con volver a cogerla (decisión de Roi).
6. **Subes caminando**. En lo alto bajas un pequeño peldaño hasta el tablero. El hilo desaparece y el ovillo se queda abajo.

### Zona 2 · La bolsa de clavos (Objetivo 2)
1. Sobre la mesa baja, una **bolsa de clavos** sobresale de una estantería colgando de **3 hilos deshilachados**.
2. **Cortas los 3 hilos con agujas.** Cada corte se conserva.
3. La bolsa se vuelca: lluvia de clavos de 2 s y una montañita a tus pies.

*Obtienes:* clavos ilimitados. Con X eliges aguja o clavo.

### Zona 3 · La regla-puente (Objetivo 2)
1. Un **hueco de 20 cm** (3 m percibidos, imposible de saltar) separa la mesa baja de la **repisa** de la cajonera. En la repisa hay una **regla** de pie, inclinada hacia ti, frenada por un **calzo de goma de borrar que asoma por su costado**.
2. Una aguja a la goma **se clava pero no la mueve**: hace falta algo más pesado.
3. Desde la **esquina** de la mesa baja, con un ángulo de al menos 35–45°, ves el costado de la goma. **Un clavo la golpea de lado** y la saca: la regla cae sobre el hueco y forma un puente (C03). Si le das de frente, la regla tiembla y el **costado de la goma brilla un instante** como pista (G08).
4. **Cruzas caminando.** Si caes, vuelves al último punto seguro.

### Zona 4 · La cajonera-escalera (Objetivo 2)
1. Sobre la repisa, un módulo de **cajones de tornillería** que se abren al presionar, en tres columnas escalonadas. El primero está entreabierto como pista.
2. **Clavo al primer cajón:** sale su tapa, un peldaño de 0,9 m percibidos. **Saltas** encima.
3. Igual con el **segundo** y el **tercero**. La tapa del tercero queda al nivel del techo.
4. Llegas a **lo alto de la cajonera** (PS5): desde ahí se domina el pasillo del robot.

### Zona 5 · El robot aspirador (Objetivo 3)
1. Abajo, el **robot** patrulla un **pasillo** justo de su ancho, yendo y viniendo **delante de una abertura** lateral (B) que da a la base de la mesa de trabajo. No se puede rodear ni saltar (1,35 m). Deja una **franja limpia** en el polvo, de pared a pared, que cubre la abertura: es su territorio. La pila de libros llega al pasillo en A, fuera de su alcance (posiciones en [13 §5.1](13_cotas_y_mapa_v3.md#51-pasillo-del-robot-r01-r02)).
2. Más allá del final de la franja, hacia el fondo del pasillo, hay una **botella** con líquido de color en una balda. Junto a la pared, la **base de carga**, quieta, lleva la pegatina *"¡No usar sobre superficies mojadas!"*, que también está en el robot.
3. **Clavo al botón OFF:** es una **trampa**. Luces rojas y ruido: el robot acelera y **alarga su recorrido** hasta pasar bajo la botella.
4. **Aguja al punto frágil de la botella** (el clavo rebota): chorro y **charco** bajo la balda.
5. Las ruedas del robot pisan el charco: **chispas y se para para siempre**, ya **más allá de la abertura**, que queda libre (C01). Su tapa salta y la **canica 1** sale despedida **hacia la abertura**, donde se queda a tu alcance (R01).
6. **Bajas** por la **pila de libros** hasta A, recorres el pasillo y **recoges la canica 1**. El charco se puede pisar sin peligro.

*Orden libre:* si perforas la botella antes del OFF, el charco queda fuera de la franja limpia. Su ficha dice: *"El recorrido normal no llega al charco; en el modo descontrolado sí."*
*Si bajas antes de pararlo:* puedes esperar en A. **Si pisas la franja limpia con el robot en marcha** (en cualquier modo), el robot se gira, pita con luz roja y se abalanza (~0,4 s); fundido y vuelves a lo alto de la cajonera (PS5). Es la única regla, y se ve: así **no es posible colarse por la abertura** con el robot en marcha (decisiones de Roi, 16 y 30/11/2026).

### Zona 6 · La base de la mesa: las canicas (Objetivo 4)
1. Cruzas la abertura (PS6). Del canto de la mesa cuelga una **bandejita** con la **canica 2**, sobre una esponja. Junto a una pata hay un **paquete de chicles**. Arriba, en un **atril inclinado 45°** en el borde del tablero, una **diana de corcho** te mira (C10).
2. **Aguja al hilo de la bandejita:** la canica 2 cae en la esponja y la **recoges**.
3. **Montas el clavo-canica:** con el arco colgado, tocas el paquete de chicles con un clavo y le queda una **bolita rosa en la cabeza**. Con la otra mano coges una canica del cinto, juntas las manos y mantienes: **2 s** la primera vez y **1 s** las siguientes. El chicle envuelve la canica y obtienes el **clavo-canica**.
4. **Disparas un clavo-canica a una pata de la mesa** (en cualquier punto hasta la altura de tus ojos; la pata se resalta al apuntarla con un clavo-canica) y **otro a la diana**, en cualquier orden. El disco del portal aparece apoyado en el suelo, delante de la pata y bajo el impacto (decisión de Roi, 30/11/2026). El primero abre un portal inactivo; con el segundo **se enlazan**. Si los dos quedan al mismo nivel: *"Necesitas una canica en la pata y otra en la diana."*
5. **Caminas hacia el disco de la pata:** se bloquean los controles, fundido y apareces en la zona segura del tablero (PS7), mirando a la máquina. Solo después de guardar PS7 **se apaga el portal** (C07). Si el salto se interrumpe antes, vuelves a PS6 con el enlace intacto (R11).

### Zona 7 · La máquina y la plomada: final (Objetivo 4)
1. La máquina tiene un **pulsador de seta** en el centro de una **bandeja en embudo** de 4,5 m percibidos. Ficha: *"Botón de seguridad. Necesita un peso de 150 g apoyado un segundo. Tú pesas unos 20."* Ni un empujón ni un clavo lo activan (C08).
2. Del brazo de un **flexo** cuelga una **plomada** de 200 g, que un **pestillo** retiene **levantada a un lado**.
3. **Clavo al pestillo:** la plomada oscila despacio (3,5 s por vaivén), siempre sobre la bandeja. Ahora el hilo se puede cortar.
4. **Aguja al hilo.** El botón se ilumina cuando la plomada pasa por el centro, como ayuda. Cortes cuando cortes, la plomada cae **dentro** (cálculo en [13 §6](13_cotas_y_mapa_v3.md#6-péndulo-c04-r15)). Un **asentamiento controlado** la lleva rodando al centro y la deja quieta sobre el pulsador el segundo que necesita (aprobado por Roi, R15).
5. **Final:** destello blanco, el taller "encoge" y vuelves a tu tamaño. Pantalla final con tu tiempo.

---

## 6. Calendario de desbloqueos

| Momento | Se desbloquea | Hasta |
|---|---|---|
| Zona 0 · inicio | Mirar, caminar, saltar, agarrar, inspeccionar | Final |
| Zona 0 · agarrar el acerico | Agujas en el carcaj | Final |
| Zona 0 · fusionar clip + goma (3 s) | Arco: disparar | Final |
| Zona 1 · fusionar aguja + hilo del ovillo (2 s, con arco) | Aguja con hilo | Fin de la zona 1 |
| Zona 2 · caída de la bolsa | Clavos | Final |
| Zona 5 · recoger la canica 1 | Canica 1 | Recuperable hasta el salto |
| Zona 6 · recoger la canica 2 | Canica 2 | Recuperable hasta el salto |
| Zona 6 · enlazar | Teletransporte (un salto) | Se apaga tras el salto (decisión de Roi) |

El chicle no se desbloquea: es material fijo de la zona 6.

---

## 7. Qué pasa si fallas

| Situación | Qué ocurre |
|---|---|
| Fallas un disparo | El proyectil cae o se clava; sacas otro. |
| Separas las manos durante una fusión | Si es menos de 0,3 s, no pasa nada; si no, el anillo baja despacio y sigue al volver a juntarlas. |
| Sueltas un objeto durante una fusión | Se cancela; los objetos siguen como estaban. |
| Juntas dos objetos que no combinan | Tiemblan y suena "no encaja"; no hay anillo. |
| Juntas un clavo sin chicle con una canica | No hay anillo; la ficha recuerda el chicle. |
| Lanzas a mano un clavo o una aguja a un mecanismo | Rebota sin efecto: solo el arco resuelve puzles. |
| Clip o goma caen fuera de alcance | Vuelven a una posición accesible, sin copias. |
| Sueltas el arco lejos de la cadera | Cae y vuelve al cinto a los 2 s. |
| Un clavo-canica falla, se lanza a mano o se recoge | El clavo se descarta y vuelve la canica suelta; hay que fusionarla otra vez (1 s). |
| Intentas fusionar el hilo del ovillo sin arco | Puedes inspeccionarlo, pero no hay anillo. |
| La aguja con hilo no entra en el ojal o la lanzas | Si queda cerca, la vuelves a coger. Si no, el ovillo brilla: "Cortar hilo" (apuntando al ovillo o en el menú) la hace desaparecer y hay un cabo nuevo para fusionar otra. |
| Sueltas el hilo a mitad del tirón | Queda colgando; lo vuelves a coger. |
| Tiras en mala dirección | El cartón tiembla sin moverse. |
| El clavo da en la regla o en la cara de la goma | La regla tiembla, la goma no sale y su costado brilla un instante: golpéala de lado. |
| Disparas a un cajón que no es peldaño | Se abre un poco y vuelve a cerrarse. |
| Caes fuera del recorrido | Vuelves al último punto seguro. |
| Pisas la franja limpia con el robot en marcha (también para cruzar la abertura) | El robot se gira, pita y se abalanza: vuelves al último punto seguro conquistado (PS5). |
| Perforas la botella antes del OFF | El charco espera fuera de la franja limpia. |
| El clavo da en la botella | Rebota. |
| Una canica no se ancla (fuera de la pata o de la diana) | Vuelve la canica suelta al cinto a los 2 s. |
| Las dos canicas en el mismo nivel | No se enlazan; "Recoger canicas" devuelve las dos sueltas, también las que están en vuelo. |
| Abres el menú mientras fusionas o tensas | La acción se cancela sin perder nada. |
| Caes desde la mesa de trabajo | Vuelves a PS7. |
| Disparas al hilo antes de soltar el pestillo | No se corta. |
| Fallas el hilo mientras oscila | Sigue oscilando. |
| Empujas el botón o le disparas un clavo | No basta: la ficha lo explica. |

---

## 8. Ritmo y duración

| Zona | Minutos (estimados) |
|---|---|
| 0 · Costurero | 2,0 – 2,5 |
| 1 · Rampa | 1,0 – 1,5 |
| 2 · Bolsa | 1,0 – 1,5 |
| 3 · Regla | 0,5 – 1,0 |
| 4 · Cajonera | 1,0 – 1,5 |
| 5 · Robot | 2,0 – 2,5 |
| 6 · Canicas | 1,5 – 2,0 |
| 7 · Máquina | 1,0 – 1,5 |
| **Total** | **10 – 14** |

**Medición:** primero las zonas 0–3, con 2 o 3 personas, y después el recorrido completo. **Recortes** (orden aprobado por Roi): 1) canica 2 ya en el suelo; 2) bolsa con 2 hilos; 3) dos cajones de subida.

---

## 9. Requisitos del enunciado

| Requisito | Dónde |
|---|---|
| Escena 3D | Todo el taller |
| Navegador del visor | WebXR (React Three Fiber + `@react-three/xr`) por HTTPS |
| Sesión inmersiva | Pantalla de inicio con comprobación y "Entrar en VR" |
| Al menos tres objetos | Zona 0: acerico, goma y clip |
| Seleccionar o activar | Resalte, inspección y agarre |
| Respuesta visual | Resalte, ficha y consecuencias de cada puzle |
| Respuesta visual o sonora | Fusiones (anillo, chispas, vibración), lluvia de clavos, chispas del robot, destello final |
| Interfaz React | Inicio, opciones, menú de muñeca y final ([14 §5](14_controles_confort_interfaz_v3.md#5-interfaz-react)) |

---

## 10. Pendiente para cerrar la v3

1. ✅ **C07:** el portal se apaga tras el salto (decidido por Roi).
2. ✅ **`fusion.md` §10:** decidido por Roi (30/11/2026) y aplicado: fusión A, arco 5.1.b (3 s), clavo-canica 5.2.a (2 s y luego 1 s), aguja con hilo como fusión (2 s) y lanzar a mano sin resolver puzles.
3. ✅ **Segunda revisión de la v3** (Gemini G01–G10 y Codex X01–X19): unificada y aplicada en [17](17_revision_v3_unificada.md).
4. 🧪 **Fase 0** en las Quest 3: fusión (distancia de unión, duraciones, hápticos), arco, saltos de 0,9 m con su separación, velocidad de los proyectiles hasta la diana, clavo-canica, lanzar a mano y medición de CPU/GPU. Después, el mapa medido.
5. 👤 Fuera del flujo: investigación con tus palabras e idioma de la entrega.
