# Revisión de la v3: informes de Gemini y Codex unidos

**Fecha:** 30/11/2026 · **Revisión:** Claude.
**Fuentes:** el informe de Gemini sobre la v3 (G01–G10; veredicto "listo con ajustes"; se recibió por chat y no está en el repositorio), el [informe de Codex](15_informe_codex_v3.md) (X01–X19; veredicto "no listo") y las [respuestas de Roi](16_decisiones_roi_revision_v3.md). Se añaden las tres respuestas de Roi a las preguntas de Gemini del 30/11/2026.
**Aplicado en:** [11 flujo](../../3_diseno/01_flujo.md), [12 guía](../../3_diseno/02_objetos.md), [13 cotas](../../3_diseno/03_cotas_y_mapa.md), [14 controles](../../3_diseno/04_controles_e_interfaz.md) y [`fusion.md`](../../3_diseno/05_fusion.md). No se toca nada de 01–09 ni `docs/3_diseno/`.

---

## 1. Decisiones de Roi aplicadas

| Tema | Decisión | Dónde lo dijo |
|---|---|---|
| Clavo-canica recuperado | **El clavo se descarta y vuelve la canica suelta.** Hay que fusionarla otra vez (1 s). Vale al fallar el anclaje, al lanzarlo a mano y con "Recoger canicas" | 16 (respuesta 1) y respuesta 1 a Gemini |
| Aguja con hilo perdida | Si queda cerca, se vuelve a coger. Si no, un botón **corta el hilo** y deja un cabo nuevo para fusionar otra aguja | 16 (respuesta 2) |
| Plomada | **Asentamiento final controlado** sobre el pulsador | 16 (respuesta 3) |
| Acceso anticipado a Z6 | **No debe poder colarse nadie** | 16 (respuesta 4) |
| Arco | **Solo se enfunda al soltarlo cerca de la cadera** | Respuesta 2 a Gemini |
| Rayo sin arco | Lo decide Claude: sale de **la mano que pulsa el gatillo**, salvo la que sostiene el arco | Respuesta 3 a Gemini |

**Concreciones de Claude** (Roi las puede cambiar):
- "Cortar hilo" es una opción del **menú de muñeca** (Y + gatillo), visible solo mientras existe la aguja con hilo. Así no se añade ningún botón nuevo.
- La aguja abandonada **desaparece**. Roi permitía también que quedara colgando; desaparecer evita objetos sueltos.
- Para que nadie se cuele: en patrulla normal el robot tapa siempre la abertura y, en modo descontrolado, cruzar el umbral cuenta como ser alcanzado.
- El arco soltado lejos de la cadera cae (no se lanza) y vuelve al cinto a los 2 s.

---

## 2. Lista unificada R01–R21

**Valoración:** *Real*, *Parcial* o *Malentendido*. **Estado:** ✅ aplicado · 🧪 aplicado en diseño, falta la fase 0.

| ID | Problema | Viene de | Valoración | Gravedad | Estado | Solución aplicada |
|---|---|---|---|---|---|---|
| R01 | El robot parado podía seguir tapando la abertura, y la canica 1 podía quedar detrás de él | X01, G04 | Real | Bloqueante | ✅ | Posiciones del pasillo fijadas (13 §5.1): el robot se para con su borde a 1,75 m de la abertura. La canica sale despedida **hacia la abertura**. El charco se puede pisar |
| R02 | Se podía colar alguien hacia Z6 con el robot descontrolado | X04, X09-4, 16-4 | Real | Grave | ✅ | La patrulla normal tapa siempre la abertura. En modo descontrolado, cruzar el umbral cuenta como ser alcanzado (13 §5.1) |
| R03 | El alcance de 1,8 m solo vale aterrizando a la misma altura; al subir 0,9 m es ≈ 1,19 m. No había separaciones entre cajones | X03 | Real | Bloqueante | ✅🧪 | ≤ 4 cm (0,6 m) entre huellas, tapas de 8 × 8 cm y 14 cm libres encima (13 §3) |
| R04 | Faltaba la velocidad de los proyectiles: la diana está a ~13,5 m | X02 | Real | Bloqueante | ✅🧪 | De 8 a 25 m/s según la tensión. Para la diana bastan ~16 m/s (13 §1 y §5.2) |
| R05 | No se definía cómo se mide una caída; quedaban atajos posibles (rampa sobre el muro, saltos hacia los libros) | X04, X05 | Real (lo de la rampa, *Parcial*: la v3 ya trataba como caída aterrizar fuera del recorrido) | Grave | ✅ | Desnivel entre la superficie de despegue y la de aterrizaje, y tabla de **superficies autorizadas por progreso** (13 §7.1–7.2) |
| R06 | El robot devolvía a PS5 aunque no se hubiera conquistado | X06 | Parcial (con la geometría cerrada no se llega al pasillo sin PS5) | Grave | ✅ | Devuelve al último punto seguro **conquistado** |
| R07 | Al completar una fusión no se definía qué pasaba con la mano que soltaba su objeto | X07 | Real | Grave | ✅ | Cierre atómico. La mano queda libre y hay que volver a pulsar. El progreso es de esa pareja concreta (14 §1, `fusion.md` §7) |
| R08 | `clavoConChicle` como estado global: el siguiente clavo heredaría el chicle | G06 | Real | Grave | ✅ | El chicle pertenece a la instancia del clavo (`fusion.md` §8, 12) |
| R09 | Al pasar de 04 a 14 se perdieron las fichas fijas y el área ampliada (E12), y faltaba de qué mano sale el rayo | G05 | Real | Grave | ✅ | Restaurado. Rayo de 20 m desde la mano que pulsa el gatillo, salvo la del arco (14 §1) |
| R10 | El límite de 24 proyectiles podía borrar un clavo-canica anclado o la aguja con hilo | X10 | Real | Grave | ✅ | Se excluyen mientras estén activos (14 §4) |
| R11 | El salto no era una transacción; "Recoger" podía chocar con proyectiles en vuelo | X11 | Real | Grave | ✅ | Bloquear → trasladar → guardar PS7 → apagar portal. Si se interrumpe, se vuelve a PS6 con el enlace. "Recoger" cancela lo que está en vuelo (13 §7.2) |
| R12 | Faltaban el tamaño y la altura del disco inferior, y el tamaño de la diana | X12 | Real | Grave | ✅ | Franja de veta clara de 0,3 a 1,2 m, disco apoyado en el suelo, diana de Ø 3 m y zona de salida de 3 × 3 m (13 §5.2) |
| R13 | Lo lanzado a mano conservaba colisiones que podían mover mecanismos o servir de apoyo | X13 | Real | Grave | ✅ | Colisión decorativa, no pisable. Los mecanismos solo aceptan impactos del arco (14 §1) |
| R14 | Abrir el menú o perder el seguimiento a mitad de una acción dejaba estados colgados | X14 | Real | Grave | ✅ | Interrupción común: cancela sin perder recursos y exige entradas nuevas (14 §4.2) |
| R15 | Entrar en la bandeja no garantiza un segundo sobre el pulsador; el cálculo de caída omitía la velocidad vertical | X15, X16 | Real (X16 corrige un cálculo de Claude) | Grave / menor | ✅ | Asentamiento controlado (Roi). Recálculo: peor caso ≈ 1,84 m < 2,25 m (13 §6) |
| R16 | No se definía cómo se enfunda el arco ni cómo se recupera | G02 | Real | Grave | ✅ | Se enfunda cerca de la cadera (Roi). Si se suelta en otro sitio, cae y vuelve a los 2 s |
| R17 | Aguja con hilo lanzada o perdida; se podían crear varias | X08, G03 | Real | Grave | ✅ | Solo una a la vez, no cuenta para el límite y se recupera según la decisión de Roi (14 §4.1) |
| R18 | El esquema de fusión escribe en Zustand en cada fotograma | X17 | Real | Grave | ✅ | Progreso en refs; al almacén solo llegan eventos discretos (`fusion.md` §8, 14 §5) |
| R19 | El ciclo de vida del clavo-canica era contradictorio | X09, G01 | Real | Grave | ✅ | Decisión de Roi: vuelve la canica suelta |
| R20 | Documentación: §10 de `fusion.md` seguía como "pendiente", fechas antiguas, pista de la goma, espacio en Z7 | X18, G07, G08, G09, G10 | Real | Menor | ✅ | §10 cerrado, fechas al 30/11, brillo del costado de la goma al fallar de frente, ≥ 40 cm libres en Z7 |
| R21 | La fase 0 sigue pendiente y algunos ✅ de la lista C eran demasiado concluyentes | X19 | Real | Grave | 🧪 | Ver apartado 3 |

**Sin malentendidos claros en esta ronda.** Gemini cuenta 15 puntos resueltos y 7 a validar; Codex considera demasiado concluyentes los ✅ de C01–C05, C08, C10, C14, C15, C17, C18 y C22. Las dos lecturas son compatibles: estaban resueltos en el texto, pero faltaban los detalles que ahora añaden R01–R19.

---

## 3. Estado tras esta revisión

- **Resuelto en el diseño:** todos los puntos R01–R20.
- **Pendiente de la fase 0 (Quest 3):** salto (altura, alcance y separación de los cajones), velocidad de los proyectiles hasta la diana, fusión (distancia, duraciones, hápticos), arco y goma, clavo-canica, lanzar a mano, confort de los saltos y medición de CPU/GPU. Los puntos C02, C04, C05, C11, C12, C13 y C21 de la [lista 10](10_lista_unificada_v3.md) dependen de ella.
- **Fuera del flujo (Roi):** investigación con sus palabras e idioma de la entrega.
- **Nada pendiente de decisión de Roi**, salvo que quiera cambiar alguna de las concreciones del apartado 1.
