# Tercera revisión de diseño y experiencia · Flujo v3 (tras R01–R21)

**Proyecto:** Experiencia inmersiva · Meta Quest 3 · WebXR + React  
**Archivos revisados:** `17_revision_v3_unificada.md`, `16_decisiones_roi_revision_v3.md`, `11_flujo_v3.md`, `13_cotas_y_mapa_v3.md`, `14_controles_confort_interfaz_v3.md` y `fusion.md`. *(Nota: en este envío no se adjuntó la versión actualizada de `12_guia_objetos_v3.md`; ver H06).*

---

## 1. Veredicto

**LISTO CON AJUSTES**

El diseño de la versión 3 ha alcanzado una solidez técnica y geométrica excelente: los 21 puntos de R01–R21 están bien integrados y todas tus decisiones cerradas se respetan sin contradicciones. **Ya puedes pasar a la Fase 0 en las Meta Quest 3** sin bloqueantes. Solo conviene pulir **3 detalles de experiencia de usuario (graves)** ligados a las concreciones de Claude (el umbral invisible del robot, el descubrimiento de «Cortar hilo» y la altura de la franja de la pata en Z6) y 4 ajustes menores de documentación antes de congelar la v3 definitiva.

---

## 2. Verificación R01–R21

| ID | ¿Resuelto? | Comentario |
| :--- | :--- | :--- |
| **R01** | **Sí** | Excelente: robot parado en +4,8 m (borde en +2,25 m, margen de 1,75 m sobre la abertura), canica 1 despedida hacia −x (entre +1,0 y 0) y charco pisable (`13` §5.1, `11` Z5). |
| **R02** | **Parcialmente** | Impide colarse en patrulla normal y descontrolada (`13` §5.1), pero la concreción del umbral invisible puede sentirse injusta si el robot está lejos (ver **H01**). |
| **R03** | **Sí** *(🧪 Fase 0)* | Separaciones de ≤ 4 cm entre huellas, tapas de 8 × 8 cm y 14 cm libres encima (`13` §3). Coherente con el alcance de 1,19 m al subir 0,9 m. |
| **R04** | **Sí** *(🧪 Fase 0)* | Velocidad de 8–25 m/s proporcional al tensado; ~16 m/s bastan para la diana (`13` §1 y §5.2). |
| **R05** | **Sí** | Caída medida entre superficie de despegue y aterrizaje + tabla de superficies autorizadas por progreso (`13` §7.1–7.2). Cierra todos los atajos. |
| **R06** | **Sí** | Devuelve siempre al último punto seguro **conquistado** (`13` §7.2, `14` §3, `11` §3.5). |
| **R07** | **Sí** | Cierre atómico, mano liberada exigiendo nueva pulsación de grip y progreso ligado a la pareja concreta (`14` §1, `fusion.md` §7). |
| **R08** | **Sí** | El chicle pertenece a la instancia del clavo (`14` §1, `11` §3.6, `fusion.md` §8.2). Queda un resto de texto antiguo en `fusion.md` §8.1 y §8.3 (ver **H05**). |
| **R09** | **Sí** | Restauradas las fichas fijas a ~1 m, área ampliada en móviles y rayo de 20 m desde la mano que pulsa el gatillo salvo la del arco (`14` §1, `11` §3.4). |
| **R10** | **Sí** | Clavo-canica anclado y aguja con hilo excluidos del límite de 24 mientras sigan activos (`14` §4, `11` §3.3). |
| **R11** | **Sí** | Salto definido como transacción atómica; si se interrumpe antes de PS7 vuelve a PS6 con el enlace intacto (`13` §7.2, `11` Z6). |
| **R12** | **Parcialmente** | Medidas claras (veta 0,3–1,2 m, disco Ø 2,2 m en el suelo, diana Ø 3 m, PS7 3 × 3 m en `13` §5.2), pero limitar el tiro a 1,2 m de altura penaliza innecesariamente al jugador (ver **H03**). |
| **R13** | **Sí** | Colisiones decorativas, no pisables y mecanismos filtrados solo a impactos del arco (`14` §1, `13` §4, `11` §3.7). |
| **R14** | **Sí** | Regla común de interrupciones limpias sin pérdida de recursos y exigiendo entradas nuevas (`14` §4.2, `11` §3.5). |
| **R15** | **Sí** | Asentamiento final controlado sobre el pulsador y recálculo con velocidad vertical (1,84 m < 2,25 m) (`13` §6, `11` Z7). |
| **R16** | **Sí** | Enfundado solo cerca de la cadera; si cae lejos vuelve al cinto a los 2 s (`14` §1 y §4, `11` §3.3). Conviene pista visual de la cadera en Z0 (ver **H04**). |
| **R17** | **Parcialmente** | Lógica impecable (una sola aguja con hilo, recuperación cercana o «Cortar hilo» en `14` §4.1), pero esconder «Cortar hilo» en el menú de muñeca puede atascar a un jugador novel (ver **H02**). |
| **R18** | **Parcialmente** | Bien especificado en `14` §5 y en la nota de `fusion.md` §8.3, pero el pseudocódigo de `fusion.md` §8.3 y la tabla de §8.1 siguen usando Zustand (ver **H05**). |
| **R19** | **Sí** | Unificado en todos los archivos: el clavo se descarta y vuelve la canica suelta al cinto (`11` §3.6, `14` §4.1, `fusion.md` §5.2). |
| **R20** | **Sí** | §10 de `fusion.md` cerrado, fechas al 30/11, brillo del costado de la goma en `11` Z3 y ≥ 40 cm libres en Z7 (`13` §5.2). Falta verificar `12` (ver **H06**). |
| **R21** | **Sí** | Separación clara entre lo resuelto en diseño y lo pendiente de validar en Fase 0 (`17` §3, `11` §10). |

---

## 3. Hallazgos (experiencia, concreciones y coherencia)

| ID | Gravedad | Archivo y sección | Cita exacta | Problema | Propuesta |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **H01** | **Grave** | `17_revision_v3_unificada.md` §1; `13_cotas_y_mapa_v3.md` §5.1 (punto 5); `11_flujo_v3.md` §5 (Z5) | `13` §5.1: *"En el modo descontrolado deja un hueco unos instantes en cada vuelta, así que la abertura tiene además un umbral: cruzarlo con el robot en marcha cuenta como ser alcanzado y devuelve al último punto seguro (R02). Dentro del juego: el robot descontrolado detecta el movimiento y se abalanza."* | **Concreción de Claude con riesgo de UX:** si el robot está lejos (p. ej. en +4 m) y el jugador cruza el umbral y sufre un fundido a negro instantáneo, se sentirá como un muro invisible o un bug, no como una reacción física del robot. | Hacer que al cruzar el umbral con el robot descontrolado haya una **reacción visual/sonora de 0,4 s** (el robot gira, pita con luz roja intensa y se abalanza hacia el jugador) antes del fundido a negro. Así el jugador entiende al instante por qué ha fallado. |
| **H02** | **Grave** | `17_revision_v3_unificada.md` §1; `14_controles_confort_interfaz_v3.md` §4.1 y §5; `11_flujo_v3.md` §5 (Z1) | `17` §1: *"'Cortar hilo' es una opción del menú de muñeca (Y + gatillo), visible solo mientras existe la aguja con hilo."* | **Concreción de Claude difícil de descubrir:** en la Zona 1 el jugador todavía no ha tenido motivo para abrir el menú de muñeca (Y). Si dispara la aguja con hilo fuera de alcance, puede frustrarse intentando sacar otro cabo del ovillo sin saber que «Cortar hilo» está en el menú. | Mantener la opción en el menú de muñeca, pero añadir una **pista contextual en el ovillo**: si el jugador apunta o inspecciona el ovillo mientras la aguja con hilo está fuera de alcance, mostrar el aviso *"Aguja fuera de alcance: abre el menú (Y) para cortar el hilo"* (o permitir cortarlo directamente al interactuar con el ovillo). |
| **H03** | **Grave** | `13_cotas_y_mapa_v3.md` §5.2; `11_flujo_v3.md` §5 (Z6) | `13` §5.2: *"Anclaje inferior: solo en una franja marcada con una veta clara en la cara de las patas, de 2 a 8 cm de altura (0,3–1,2 m). Al anclarse, el disco del portal (Ø 2,2 m, vertical) aparece apoyado en el suelo delante de la pata... Una canica clavada fuera de la franja no se ancla y vuelve al cinto."* | **Frustración en Z6:** disparar a la altura de los ojos (~1,65 m percibidos) es lo más natural en VR. Si el jugador acierta a la pata a 1,5 m de altura, el clavo-canica rebota, **pierde la fusión y tiene que volver a untar chicle y fusionar 1 s**, lo cual resulta punitivo y confuso (una veta clara puede parecer solo textura). | Ampliar la zona válida de la pata hasta al menos **1,8 m percibidos** (toda la zona inferior accesible a la vista) y proyectar igualmente el disco del portal apoyado en el suelo justo debajo del impacto. Además, resaltar suavemente esa zona al apuntar con un clavo-canica. |
| **H04** | **Menor** | `14_controles_confort_interfaz_v3.md` §1; `11_flujo_v3.md` §3.3 y Z1 | `14` §1: *"El arco solo se enfunda si lo sueltas cerca de la cadera (decisión de Roi); soltado en otro sitio cae y vuelve solo al cinto a los 2 s"* | **Descubrimiento del enfundado:** en Z0 el jugador termina con el arco en la mano y en Z1 debe colgarlo para fusionar aguja + hilo. Aunque soltarlo al suelo lo devuelve en 2 s (buena red de seguridad), el jugador puede creer que lo ha perdido y no aprender dónde está la zona de enfundado. | Mostrar una **silueta o anillo discreto en la cadera** la primera vez que el jugador sostiene el arco (o cuando intenta agarrar el cabo del ovillo con el arco en la mano) para enseñar el gesto de enfundado de forma diegética. |
| **H05** | **Menor** | `fusion.md` §8.1 y §8.3 | `fusion.md` §8.1: *"Estado global (por ejemplo, Zustand) \| Qué objeto lleva cada mano, estado de cada objeto (clip abierto, clavo con chicle...) y progreso de la fusión."* · §8.3: *"`else s.setFusion(p)`"* | **Contradicción interna en documentación técnica:** §8.1 aún menciona «clip abierto» (eliminado con 5.1.b) y pone «progreso de la fusión» en Zustand, y el código de §8.3 aún llama a `s.setFusion(p)` y `receta.condicion(s)` sin `objA`, contradiciendo la nota de R18 justo debajo y `14` §5. | Limpiar §8.1 (quitar «clip abierto» y «progreso de la fusión» de Zustand) y actualizar el pseudocódigo de §8.3 para usar `useRef` y `objA.tieneChicle`. |
| **H06** | **Menor** | `12_guia_objetos_v3.md` | *(Archivo actualizado no adjunto en esta entrega).* | No se ha podido auditar si `12_guia_objetos_v3.md` incorpora ya R01 (canica hacia abertura), R08 (chicle por instancia), R12 (veta clara y diana Ø 3 m), R15 (asentamiento), R16 (arco) y R17 (cortar hilo). | Revisar `12_guia_objetos_v3.md` contra `11_flujo_v3.md` antes de promover la v3 a `docs/3_diseno/`. |
| **H07** | **Menor** | `13_cotas_y_mapa_v3.md` §3 | `13` §3: *"Pila de libros (bajada) \| 36,9 / 30,7 / 24,6 / 18,4 / 12,3 / 6,1 / 0 \| — \| 7 peldaños de 6,1 cm en la cara del pasillo"* | **Confort VR al bajar:** 7 peldaños seguidos de 0,91 m percibidos (casi 1 metro de caída en cada paso) pueden resultar bruscos al bajar caminando en VR, aunque no cuenten como caída. | Validarlo en Fase 0 con la viñeta activa; si resulta brusco, suavizar la bajada usando libros más finos (~3–4 cm reales) o una carpeta inclinada como rampa sobre los libros. |

---

## 4. Preguntas para el diseñador

1. **Sobre H02 («Cortar hilo» en Z1):** ¿te parece bien mantener «Cortar hilo» en el menú de muñeca pero añadir un aviso en el ovillo cuando la aguja queda fuera de alcance, o prefieres que además se pueda cortar directamente interactuando con el propio ovillo?
2. **Sobre H03 (franja de anclaje en la pata de la mesa en Z6):** ¿aceptas ampliar la altura válida de la pata hasta 1,8 m percibidos (proyectando el disco siempre en el suelo) para evitar fallos frustrantes al disparar a la altura de los ojos?