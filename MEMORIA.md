# MEMORIA del proyecto · Experiencia inmersiva (Meta Quest 3 + WebXR)

Registro paso a paso de todo el trabajo. Cada entrada indica fecha, quién participa, qué se hizo y dónde está guardado.

**Equipo:** Roi (dirección y decisiones), Claude y Codex (asistentes de IA).
**Plazo:** enero de 2027.
**Enunciado:** [docs/1_enunciado/Reto - Experiencia inmersiva.docx](docs/1_enunciado/Reto - Experiencia inmersiva.docx)

---

## Índice de entradas

| # | Fecha | Tarea | Archivos |
|---|-------|-------|----------|
| 1 | 26/11/2026 | Lectura del enunciado y respuestas a la investigación guiada (Reto 5) | `docs/2_investigacion/reto5_investigacion_guiada.md` |
| 2 | 26/11/2026 | Preparación del repositorio y forma de trabajo | `README.md`, `.gitignore`, `MEMORIA.md` |
| 3 | 26/11/2026 | Concepto de escala reducida y estudio de viabilidad WebXR con React | `docs/4_historico/analisis_concepto_y_viabilidad.md` |
| 4 | 26/11/2026 | Opinión de Claude sobre el concepto y opciones para cerrarlo | `docs/4_historico/debate_concepto_opinion_claude.md` |
| 5 | 26/11/2026 | Decisiones de Roi y propuesta común del concepto para contrastar con Codex | `docs/4_historico/propuesta_comun_concepto.md` |
| 6 | 26/11/2026 | Respuesta de Codex: viabilidad y recorrido recomendado | `docs/4_historico/debate_concepto_opinion_codex.md` |
| 7 | 26/11/2026 | Roi aprueba cuatro objetivos y amplía el papel de los pasos intermedios | `docs/4_historico/estructura_aprobada.md` |
| 8 | 26/11/2026 | Roi aprueba el salto entre canicas y se prepara el cierre de concepto con Claude | `docs/4_historico/cierre_fase_1_para_roi_y_claude.md` |
| 9 | 26/11/2026 | Roi define municiones, robot, canicas y ayudas; Codex revisa dependencias | `docs/4_historico/respuesta_roi_y_revision_codex_fase_1.md` |
| 10 | 26/11/2026 | Prompt para Claude y ajuste del efecto de líquido | `docs/4_historico/prompt_para_claude_cierre_fase_1.md` |
| 11 | 26/11/2026 | Recorrido único propuesto por Claude | `docs/4_historico/recorrido_propuesto_claude.md` |
| 12 | 26/11/2026 | Decisiones de Roi sobre el recorrido y nuevas opciones (obstáculo de clavos, canicas con arco, péndulo) | `docs/4_historico/recorrido_propuesto_claude.md` (revisión 1) |
| 13 | 27/11/2026 | Regla-puente, cajonera-escalera y versión provisional final del flujo | `docs/4_historico/flujo_provisional_final.md` |
| 14 | 27/11/2026 | Revisión técnica y lógica de Codex del flujo provisional de Claude | `docs/4_historico/revision_codex_flujo_2026-11-27.md` |
| 15 | 27/11/2026 | Decisiones de Roi sobre canicas y cajonera; flujo provisional de Codex | `docs/4_historico/flujo_provisional_codex.md` |
| 16 | 27/11/2026 | Corrección de la progresión del teletransporte | `docs/4_historico/flujo_provisional_codex.md` |
| 17 | 27/11/2026 | Inicio en costurero, rampa tirando del hilo y versión definitiva provisional del flujo | `docs/4_historico/flujo_definitivo_provisional.md` |
| 18 | 27/11/2026 | Arco con aguja de tejer, aguja con hilo solo al inicio y recortes aceptados | `docs/4_historico/flujo_definitivo_provisional.md` |
| 19 | 27/11/2026 | Vara del arco: brida en lugar de aguja de tejer (pendiente de confirmar) | `docs/4_historico/flujo_definitivo_provisional.md` |
| 20 | 27/11/2026 | Arco provisional: clip que se abre con las dos manos | `docs/4_historico/flujo_definitivo_provisional.md` |
| 21 | 27/11/2026 | Flujo definitivo, guía de objetos y reorganización de la carpeta | `docs/3_diseno/flujo_definitivo.md`, `docs/3_diseno/guia_objetos.md`, `README.md`, `docs/README.md` |
| 22 | 27/11/2026 | Valoración del informe de Gemini, cuerda de goma elástica y flujo corregido (versión 2) | `docs/5_correcciones/` |
| 23 | 27/11/2026 | Auditoría exhaustiva de Codex del flujo v2 y correcciones de coherencia | `docs/5_correcciones/08_revision_codex.md` |
| 24 | 27/11/2026 | Mecánica de fusión a dos manos: investigación en otros juegos VR y opciones | `docs/6_mecanicas/fusion.md` |
| 25 | 27–30/11/2026 | Unión de las revisiones de Codex y Gemini y flujo v3 | `docs/5_correcciones/10`–`14` |
| 26 | 30/11/2026 | Decisiones de Roi sobre la fusión y aplicación en la v3 | `docs/6_mecanicas/fusion.md`, `docs/5_correcciones/10`–`12`, `14`, `README.md` |
| 27 | 30/11/2026 | Recuperación de canicas e hilo, asentamiento de plomada y bloqueo de acceso a Z6 | `docs/5_correcciones/10`–`14`, `docs/6_mecanicas/fusion.md` |
| 28 | 30/11/2026 | Reversión de la aplicación de decisiones y archivo del informe de Codex | `docs/5_correcciones/15_informe_codex_v3.md`, `16_decisiones_roi_revision_v3.md` |
| 29 | 30/11/2026 | Unión de las revisiones de la v3 (Gemini y Codex) y aplicación con las decisiones de Roi | `docs/5_correcciones/17_revision_v3_unificada.md`, 10–14, `docs/6_mecanicas/fusion.md` |
| 30 | 30/11/2026 | Tercera revisión, decisiones finales, v3 congelada y reorganización de la documentación | `docs/3_diseno/`, `docs/4_historico/`, `README.md`, `docs/README.md` |
| 31 | 30/11/2026 | Instrucciones para agentes y reparto del trabajo | `AGENTS.md`, `CLAUDE.md`, `README.md` |
| 32 | 30/11/2026 | Archivo de la auditoría de cierre y propuesta de organización para la producción | `docs/4_historico/5_revision_3_cierre/21_auditoria_cierre_y_propuesta_produccion_codex.md`, índice histórico |
| 33 | 30/11/2026 | Unificación de las propuestas de Claude y Codex en un plan hasta la entrega | `docs/5_produccion/plan_comun.md`, índice de producción, `docs/README.md` |
| 34 | 30/11/2026 | Aprobación del plan común hasta la entrega | `docs/5_produccion/plan_comun.md`, `docs/5_produccion/README.md`, `docs/README.md` |
| 35 | 30/11/2026 | Cierre de la etapa de concepto y diseño: limpieza de las auditorías | `docs/3_diseno/01`, `02`, `03`, `05`, `06`, `AGENTS.md`, `docs/4_historico/4_revision_2_v3/15_informe_codex_v3.md` |
| 36 | 30/11/2026 | Actualización del estado del plan tras completar el paso 1 | `docs/5_produccion/plan_comun.md` |

---

## Entrada 1 · 26/11/2026 · Investigación guiada (Reto 5)

**Participan:** Roi + Claude

**Qué se hizo:**
- Lectura del enunciado (`docs/1_enunciado/Reto - Experiencia inmersiva.docx`). Resumen del reto: crear con WebXR una pequeña experiencia inmersiva para Meta Quest 3, accesible desde el navegador de las gafas, con al menos tres objetos 3D que se puedan seleccionar y que respondan visualmente.
- Redacción del borrador de respuestas a las 7 preguntas del apartado 4 (Investigación guiada), con fuentes y fecha de consulta.

**Fuentes consultadas (26/11/2026):** documentación de Meta (WebXR overview, workflow, first steps), MDN Web Docs (WebXR Fundamentals, Startup and shutdown) y documentación de Three.js.

**Ideas que salen de la investigación (pendientes de decidir con Roi):**
- El enunciado menciona una "interfaz React" en las pruebas: habrá que decidir la librería 3D (Three.js puro, React Three Fiber + @react-three/xr, A-Frame o Immersive Web SDK de Meta).
- Para probar en las gafas hará falta HTTPS o ADB (ver pregunta 6).
- Para probar sin gafas: Immersive Web Emulator / IWER (ver pregunta 7).

**Estado:** borrador pendiente de revisión por Roi.

---

## Entrada 2 · 26/11/2026 · Preparación del repositorio

**Participan:** Roi + Codex

**Qué se hizo:**
- Se comprobó que el proyecto está en el repositorio Git interior `Experiencia_Inmersiva/`, cuya rama `main` tiene como remoto `origin` el repositorio de GitHub indicado por Roi. La carpeta contenedora también tiene un repositorio Git, sin commits; se evitará usarlo para este proyecto.
- Se revisó el enunciado y se actualizó `README.md` con el objetivo mínimo, el estado y la organización del trabajo. Se añadió `.gitignore` para excluir `.DS_Store`.
- Se guardó el commit `f50b990` y se subió a `origin/main`. El primer intento falló por falta de resolución de `github.com` en el entorno restringido; la subida posterior se completó correctamente.
- El archivo `docs/2_investigacion/reto5_investigacion_guiada.md` estaba sin seguimiento durante este trabajo y no se incluyó en ese commit ni se modificó.

**Pendiente de decidir con Roi:** fecha exacta de entrega, tema de la experiencia, si React es requisito obligatorio, disponibilidad de las Meta Quest 3 para pruebas y modo de acceso HTTPS.

---

## Entrada 3 · 26/11/2026 · Concepto y viabilidad

**Participan:** Roi + Codex. La opinión de Claude queda pendiente de incorporar; no se le ha consultado directamente desde este chat.

**Aportación de Roi:** crear una experiencia ambiciosa que sorprenda incluso a usuarios habituales de VR. El usuario empieza reducido de tamaño en una habitación con muebles gigantes, recoge y fusiona objetos cotidianos para fabricar herramientas como un arco y flechas, y podría intentar alcanzar una máquina que revierta su tamaño. React es un requisito confirmado de clase.

**Trabajo realizado:** se contrastó la viabilidad de WebXR con documentación actual de Meta, MDN y React Three Fiber. Se redactó `docs/4_historico/analisis_concepto_y_viabilidad.md` con una conclusión provisional, dos rutas técnicas posibles, riesgos, una primera prueba en Quest 3 y preguntas de diseño. Las fuentes y la fecha de consulta constan en ese archivo.

**Conclusión provisional:** WebXR con React es suficiente para el núcleo propuesto. WebXR no aporta por sí solo modelos, física ni lógica de fabricación; esas partes requieren bibliotecas y desarrollo. React Three Fiber con React Three XR es la opción inicial más directa por el requisito React, pero no se ha elegido definitivamente. La dificultad principal será lograr interacciones creíbles, confort y buen rendimiento dentro del plazo.

**Pendiente:** debatir el concepto con Roi y Claude, decidir habitación y objetivo, confirmar fecha exacta de enero y realizar una prueba pequeña en las Meta Quest 3 antes de cerrar el alcance.

---

## Entrada 4 · 26/11/2026 · Opinión de Claude sobre el concepto

**Participan:** Roi + Claude

**Qué se hizo:** Claude revisó `docs/4_historico/analisis_concepto_y_viabilidad.md` (Codex) y escribió `docs/4_historico/debate_concepto_opinion_claude.md` con su opinión y opciones concretas para cerrar el concepto.

**Opinión de Claude:**
- De acuerdo con la viabilidad y con React Three Fiber + `@react-three/xr`; propone fijar esta ruta ya.
- Propone incluir física ligera (`@react-three/rapier`) en la prueba de viabilidad.
- Propone un tirachinas como herramienta central (más fácil que el arco) y dejar el arco como ampliación.
- Propone recorrido por "islas" con teletransporte y objetos a la altura de la cintura real, por confort y rendimiento.
- Propone una experiencia corta y pulida de 5–7 minutos.

**Opciones planteadas a Roi (recomendada entre paréntesis):** habitación (taller de un inventor), historia (experimento fallido), obstáculo (robot aspirador), herramienta (tirachinas), duración (5–7 min). Incluye un borrador de recorrido en 4 zonas.

**Pendiente:** que Roi elija las opciones A–E; después, documento de diseño y prueba de viabilidad en Quest 3.

---

## Entrada 5 · 26/11/2026 · Decisiones de Roi y propuesta común del concepto

**Participan:** Roi + Claude

**Decisiones de Roi:**
- **Espacio:** taller de inventor / aula de tecnología. La decoración es secundaria; lo importante son las zonas interactuables encadenadas tipo puzle, usando objetos de la sala a favor del jugador (romper una bolsa de clavos, tirar una lámpara para hacer rampa…).
- **Objetivo:** volver a la máquina que revierte el tamaño. La historia de fondo no es prioritaria.
- **Obstáculos:** algo que mantenga alerta y se pueda apagar (no derrotar): láseres, sensores o robot aspirador. El gato se descarta por difícil de integrar.
- **Herramienta:** una única herramienta lanzadora (preferencia por el arco frente al tirachinas, abierto a debate). **La munición es la que da el juego.** Otras herramientas solo si mejoran el juego.
- **Inventos:** objetos científicos como canicas portal, con cuadros de texto que expliquen cómo usarlos y combinarlos.
- **Duración:** 10–12 minutos orientativos.
- **Commits:** deben aparecer solo como hechos por Roitxelo, sin coautores de Claude ni Codex.

**Propuesta de Claude** (`docs/4_historico/propuesta_comun_concepto.md`):
- Arco viable si la cuerda se dibuja como dos líneas rectas; flechas con **puntas intercambiables** (aguja, clavo, tuerca, clavo + hilo, canica portal). Tirachinas como plan de reserva.
- Usar láseres (puzle) y robot aspirador con ruta fija y botón de apagado (amenaza móvil); ambos viables.
- Canicas portal como teletransporte con fundido; fichas de ayuda al apuntar/coger objetos y libreta del inventor.
- Borrador de recorrido en 6 zonas (0–5) donde cada zona da la munición necesaria para la siguiente.

**Pendiente:** contrastar la propuesta con Codex (lista de puntos técnicos en el apartado 4 del documento) y que Roi responda a las preguntas abiertas.

---

## Entrada 6 · 26/11/2026 · Respuesta de Codex a la propuesta común

**Participan:** Roi + Codex. Documento preparado para que Roi y Claude lo revisen.

**Trabajo realizado:** se leyó la propuesta común y la opinión previa de Claude; se consultaron las fuentes actuales de Meta y Poimandres sobre WebXR con React, mandos, física, rendimiento y locomoción. Se escribió `docs/4_historico/debate_concepto_opinion_codex.md` con respuesta a las seis preguntas técnicas, una propuesta de recorrido de cuatro tramos y decisiones recomendadas. Las fuentes y la fecha de consulta figuran en ese archivo.

**Hallazgos:** el arco con dos manos es programable, pero su comodidad y precisión requieren prueba real en Quest 3; Rapier puede ayudar con pocos objetos físicos, sin convertir todos los puzles en simulaciones. Robot, láseres y teletransporte son técnicamente posibles. La propuesta común usa una tuerca antes de entregarla al jugador y acumula más mecánicas de las que conviene introducir en 10–12 minutos.

**Recomendación, aún pendiente de aprobación de Roi:** mantener taller, máquina visible, arco modular, robot y duración orientativa; empezar con dos puntas de flecha y cuatro tramos conectados. Reservar láseres, portales y puente de hilo para una ampliación. Fijar React + React Three Fiber + React Three XR como base del prototipo y probar física selectiva con Rapier.

**Sincronización:** se comprobó `origin/main` antes de esta entrada; el repositorio local solo tenía por subir el commit `4808d40` de Roi y Claude. La subida del conjunto queda registrada por el estado final de Git de esta sesión.

---

## Entrada 7 · 26/11/2026 · Cuatro objetivos aprobados

**Participan:** Roi + Codex

**Decisión de Roi:** quedan aprobados cuatro objetivos antes de detallar el mapa: (1) buscar piezas, aprender controles y montar el arco; (2) conseguir una segunda munición que abra otra mecánica; (3) detener un robot aspirador que puede patrullar hacia delante y atrás bloqueando la zona final; (4) ascender hasta la máquina y pulsar su botón de una forma especial. Roi quiere estudiar láseres, portales, herramientas del taller y pequeños obstáculos como pasos entre esos objetivos, no relegarlos automáticamente a ampliaciones.

**Trabajo realizado:** se creó `docs/4_historico/estructura_aprobada.md` como referencia actual del diseño. Distingue objetivos ya aprobados de posibles funciones de los pasos intermedios y de las decisiones que siguen abiertas. Se actualizó `README.md` y se añadió una nota de corrección al debate anterior de Codex para que su recomendación de aplazar láseres y portales no se confunda con el alcance vigente.

**Pendiente:** concretar con Roi y Claude las dos municiones, la función del láser y del portal, la acción final en la máquina y la geometría del mapa. Probar las interacciones principales en Meta Quest 3 antes de prometer una presentación visual definitiva de los portales.

---

## Entrada 8 · 26/11/2026 · Salto espacial y preparación del cierre de concepto

**Participan:** Roi + Codex. Se prepara un documento para la siguiente aportación de Claude.

**Decisión de Roi:** le gusta una pareja de canicas conectadas que permita un salto espacial. Ver a través del portal no es esencial en la primera versión y puede estudiarse al final.

**Trabajo realizado:** se actualizó `docs/4_historico/estructura_aprobada.md` con esa decisión. Se redactó `docs/4_historico/cierre_fase_1_para_roi_y_claude.md`: separa lo decidido de seis decisiones de concepto todavía abiertas, presenta dos posibilidades para el final y formula un encargo concreto para que Claude responda sin reabrir los cuatro objetivos ya aprobados. El documento final detallado se redactará más adelante, cuando mapa, mecánicas, objetos y flujo estén cerrados; `MEMORIA.md` seguirá conservando el debate y las decisiones paso a paso.

**Pendiente:** recibir y contrastar la opinión de Claude y las elecciones de Roi sobre municiones, láser, robot, activación de canicas, final y ayudas. Confirmar fecha de entrega y disponibilidad de Quest 3 para pruebas.

---

## Entrada 9 · 26/11/2026 · Nuevas decisiones de Roi y revisión de mecánicas

**Participan:** Roi + Codex. Se prepara la siguiente revisión de Claude.

**Decisiones y propuestas de Roi:** primera munición de agujas; segunda de clavos obtenidos al disparar a los últimos hilos de una bolsa que sobresale de una mesa y crea un alijo infinito al caer. Antes habrá un tutorial guiado de aguja y movimiento y posiblemente un puente de acceso. El láser debe tener una función con sentido. El robot patrulla en línea: un clavo pulsa un falso apagado que lo descontrola; la solución posterior consiste en perforar una botella para que el agua caiga sobre su recorrido y lo cortocircuite. Tras el robot se obtiene una canica que era su fuente de poder y se ve la segunda en una plataforma; lanzar ambas activa el enlace espacial. El botón final debe pulsarse de forma indirecta, con puntería y lógica. Los objetos se resaltan, muestran el nombre mediante una línea fina y permiten inspección voluntaria con descripción breve.

**Trabajo realizado:** se redactó `docs/4_historico/respuesta_roi_y_revision_codex_fase_1.md`, diferenciando decisiones, propuestas y cuestiones pendientes. Codex planteó reglas para munición y canicas que eviten quedarse sin recursos o atrapado; señaló la necesidad de hacer justa la trampa del robot, de decidir qué sucede si la botella se perfora antes y de comprobar si el recorrido cabe en 10–12 minutos. Se añadieron preguntas concretas para Claude y referencias a pautas técnicas de Meta.

**Pendiente:** revisión de Claude y decisiones de Roi sobre tutorial, puente, láser, recarga, botella, recuperación de canicas y mecanismo final. La comodidad de saltos, agarre, puntería y texto deberá comprobarse en Quest 3.

---

## Entrada 10 · 26/11/2026 · Prompt para Claude y líquido coloreado

**Participan:** Roi + Codex

**Aclaración de Roi:** el líquido que cortocircuita el robot puede tener otro color; no necesita parecer agua transparente.

**Trabajo realizado:** se actualizó `docs/4_historico/respuesta_roi_y_revision_codex_fase_1.md` para proponer un chorro opaco y estilizado, sin simulación completa de fluido. Se creó `docs/4_historico/prompt_para_claude_cierre_fase_1.md`, un encargo breve para que Claude proponga un único recorrido coherente, revise fallos y recuperación de recursos, estime la duración y plantee a Roi solo las decisiones imprescindibles.

**Pendiente:** recibir la propuesta de Claude, contrastarla con Roi y cerrar las decisiones antes de redactar el documento final de diseño.

---

## Entrada 11 · 26/11/2026 · Recorrido único propuesto por Claude

**Participan:** Roi + Claude

**Trabajo realizado:** Claude leyó `docs/4_historico/estructura_aprobada.md`, `docs/4_historico/respuesta_roi_y_revision_codex_fase_1.md` y las entradas 6–10, y redactó `docs/4_historico/recorrido_propuesto_claude.md`: un único recorrido de 7 zonas que conecta los cuatro objetivos aprobados.

**Recorrido propuesto:** caja de herramientas (montar arco y aprender controles) → puente obligatorio cortando un hilo con aguja → bolsa de clavos (3 hilos) → pasillo de cortadora láser (la aguja se funde; un clavo clavado en un taco de madera bloquea el haz) → robot de dos modos (clavo al OFF activa la trampa y alarga su recorrido bajo una botella; el charco de color lo cortocircuita y suelta la canica 1) → base de la mesa (aguja libera la canica 2; las canicas se disparan con el arco y un salto lleva a la mesa) → máquina (un clavo suelta una llave inglesa que se balancea y una aguja corta su hilo cuando pasa sobre el botón).

**Comprobaciones:** ningún recurso se pide antes de entregarlo; cada munición se reutiliza al menos dos veces; ningún fallo deja al jugador atascado (munición ilimitada, fundido al punto seguro, botella válida en cualquier orden, canicas recuperables, tres herramientas para el final). Estimación: 9–12,5 minutos, con lista de recortes si se excede.

**Decisiones pendientes de Roi:** final (péndulo u otra opción de Codex), función del láser, canicas disparadas con arco o lanzadas a mano, munición ilimitada o limitada, uno o dos saltos.

---

## Entrada 12 · 26/11/2026 · Decisiones de Roi sobre el recorrido

**Participan:** Roi + Claude

**Decisiones de Roi:**
1. **Final con péndulo**, con botón grande u objeto pequeño, sin que el objeto pueda caer donde no es.
2. **Se elimina el láser:** el obstáculo de la zona 3 debe superarse *gracias a* un clavo, pero sin usar el clavo como tapón.
3. **Canicas disparadas con el arco**, pero de una forma lógica (disparar una esfera con un arco no lo es).
4. **Munición ilimitada:** proyectiles en un carcaj detrás del hombro; arco y canicas colgados del cinto.
5. **Un solo salto** con las canicas.

**Trabajo realizado:** Claude actualizó `docs/4_historico/recorrido_propuesto_claude.md` (revisión 1, apartado 11):
- Péndulo: plomada pequeña, pulsador de seta grande en una bandeja en forma de embudo que guía la plomada al botón, balanceo lento en línea fija, el botón se ilumina cuando la plomada está encima, y reposición sin límite.
- Tres alternativas al láser: **balancín de contrapeso** (recomendada; peso del clavo), **peldaños de clavos** (quedarse fijo) y **circuito cortado** (conducir).
- Tres formas de disparar canicas: **flecha con dedal** (recomendada; el portal se abre donde se clava la flecha), **arco de bodoques** con bolsita en la cuerda y canica pegada con plastilina.
- Munición, inventario y número de saltos actualizados según lo decidido.

**Pendiente:** que Roi elija el obstáculo de la zona 3 y la forma de disparar las canicas. Sigue sin ser el diseño final.

---

## Entrada 13 · 27/11/2026 · Regla-puente, peldaños y flujo provisional final

**Participan:** Roi + Claude

**Decisiones de Roi:**
- Implementar dos ideas en lugar del láser:
  1. Una prueba para **hacer caer una regla y formar un puente** (no un balancín que gana peso).
  2. Subir **saltando por peldaños**, pero los peldaños **no pueden ser clavos o flechas** disparados por el jugador, porque no sería lógico que aguantasen su peso.
- Pedir una versión provisional final del flujo del juego. Después Codex la revisará con Roi, se verificará y se cerrará como definitiva.

**Propuesta de Claude** (`docs/4_historico/flujo_provisional_final.md`):
- **Regla-puente:** una regla de madera, de pie al otro lado de un hueco, frenada por una goma de borrar que hace de calzo. La aguja se clava en la goma sin moverla; un clavo la desplaza y la regla cae formando el puente.
- **Cajonera-escalera:** cajones de apertura por presión. Cada clavo hace saltar un cajón, que sirve de peldaño real. Lo alto de la cajonera es el punto seguro frente al robot.
- El puente de la zona 1 pasa a ser una **rampa de cartón** (solapa atada con hilo), para no repetir la regla que cae.
- Flujo completo en 8 zonas (0–7), con reglas comunes, orden de recursos, ritmo, duración estimada (9,5–13,5 min) y recortes posibles.
- Canicas: se mantiene la **flecha con dedal**, pendiente de que Roi la confirme.

**Pendiente:** revisión con Codex de las dudas del apartado 9 del documento; luego, verificación de Roi y cierre como definitivo.

---

## Entrada 14 · 27/11/2026 · Revisión inicial de Codex del flujo provisional

**Participan:** Roi + Codex

**Sincronización inicial:** antes de revisar el contenido, se subieron a `origin/main` los tres commits locales pendientes (`7f64a6a`, `b544c28` y `5f574f9`), siguiendo el orden solicitado por Roi.

**Trabajo realizado:** se leyeron `docs/4_historico/flujo_provisional_final.md`, `docs/4_historico/estructura_aprobada.md` y las entradas 11–13 de esta memoria. Se contrastó la viabilidad con documentación actual de Meta y React Three XR. Se escribió `docs/4_historico/revision_codex_flujo_2026-11-27.md`, que revisa orden de recursos, fallos, recuperación de canicas, duración y riesgos técnicos en Quest 3.

**Hallazgos principales:** los recursos se entregan antes de su uso. Falta explicar cómo se sube desde el suelo a la mesa baja para cruzar la regla-puente. La duración estimada de 9,5–13,5 minutos supera el objetivo por el extremo alto y todavía no se ha medido con usuarios. El arco, el carcaj, la colocación de portales, los cambios de altura y las ayudas deben probarse en Quest 3. Conviene definir el comportamiento si se corta el hilo de la plomada antes de liberar su balanceo y asegurar que recuperar las canicas no deje al jugador sin salida tras el salto.

**Pendiente de respuesta de Roi antes de escribir la versión provisional de Codex:** flecha con dedal para las canicas y posible repetición entre la regla-puente y los tres cajones accionados con clavos. El flujo de Claude se conserva sin modificaciones.

---

## Entrada 15 · 27/11/2026 · Respuestas de Roi y versión provisional de Codex

**Participan:** Roi + Codex

**Decisiones de Roi:** se descarta la flecha con dedal. Cada canica se adhiere con chicle a la parte trasera de un clavo; el chicle no exige recolección. Se mantienen los tres disparos de clavo para abrir la cajonera. La regla de mecánicas es: aguja para cortar, clavo para pulsar y canica más clavo con chicle para teletransporte. Roi pidió repartir estas acciones entre las pruebas para reducir la sensación de repetición.

**Trabajo realizado:** se redactó `docs/4_historico/flujo_provisional_codex.md` como versión separada de la de Claude. Conserva las ocho zonas y cuatro objetivos; hace que la regla-puente caiga al pulsar un cierre con clavo, alterna cada disparo de la cajonera con un ascenso, ancla las canicas con clavo y chicle, y define reintentos, recuperación de canicas y reinicio de la plomada. Corrige la conexión física entre el suelo tras la bolsa y la regla-puente situando un canal de cables entre dos superficies a la misma altura. Propone dos costuras en vez de tres para la bolsa; Roi aún debe verificar ese ajuste.

**Viabilidad y límites:** el orden de recursos es coherente y las acciones descritas pueden plantearse en React/WebXR. La estimación de 10–12 minutos no está validada: la tabla previa abarca 9,5–13,5 minutos y el arco, los tres cajones y las canicas pueden ampliar el tiempo. Hay que probar comodidad, puntería, texto, destinos de teletransporte y rendimiento en Meta Quest 3.

**Pendiente:** verificación de Roi, contraste con Claude y elaboración del mapa medido y guion técnico. Esta versión sigue siendo provisional.

---

## Entrada 16 · 27/11/2026 · Corrección de la progresión del teletransporte

**Participan:** Roi + Codex

**Corrección de Roi:** el teletransporte se desbloquea al conseguir y enlazar las dos canicas, cerca del final. No debe estar disponible para salir de la caja, bajar la rampa, cruzar la regla ni subir los cajones.

**Error de Codex:** la versión anterior introdujo teletransporte apuntado desde el inicio y lo usó para resolver huecos y alturas. También añadió un canal de cables, cambió tres hilos por dos y sustituyó el calzo de la regla por un cierre sin aprobación. Esas desviaciones no respondían a las decisiones verificadas.

**Trabajo realizado:** se reescribió `docs/4_historico/flujo_provisional_codex.md` a partir del flujo de Claude y las entradas 11–15. Antes de las canicas hay movimiento ordinario, descenso por rampa, cruce caminando de la regla y subida saltando por tres cajones. Se mantiene un solo salto espacial al activar las dos canicas. Se restauran los tres hilos de la bolsa y el calzo de la regla como propuesta provisional de Claude. Se marcaron como obsoletas las recomendaciones de teletransporte temprano en `docs/4_historico/revision_codex_flujo_2026-11-27.md` y `docs/4_historico/estructura_aprobada.md`.

**Pendiente:** Roi y Claude deben verificar el flujo corregido, especialmente cómo se llega físicamente al inicio de la regla-puente y los controles cómodos para caminar y saltar en Quest 3. No se ha probado en el visor.

---

## Entrada 17 · 27/11/2026 · Versión definitiva provisional del flujo

**Participan:** Roi + Claude

**Decisiones de Roi:**
- Al inicio no hay una caja de herramientas, sino **utensilios de costura** que tengan sentido en el taller. De ellos salen las agujas, el hilo y algo flexible para el arco.
- En la rampa, uno de los primeros disparos es una **aguja con hilo atado** (del mismo carrete que el arco). Se clava en el cartón y, con una **mecánica nueva**, el jugador **tira del hilo** para arrastrar el cartón o hacerlo caer y formar una rampa que le ayuda a **ascender**.
- Comparar los flujos de Claude y de Codex y redactar una versión definitiva provisional para que Roi la procese o la modifique y la cierre.

**Trabajo realizado:** Claude leyó las entradas 14–16, `docs/4_historico/flujo_provisional_codex.md` y `docs/4_historico/revision_codex_flujo_2026-11-27.md`, y redactó `docs/4_historico/flujo_definitivo_provisional.md`:
- Tabla comparativa de las dos versiones y qué se queda de cada una. De Codex: teletransporte solo al final, canicas con chicle detrás de un clavo, cajones alternando disparo y salto, enlace de canicas que se mantiene tras el salto, y reinicio de la plomada.
- **Inicio:** costurero volcado junto a la silla donde cuelga la bata del inventor (estaba cosiendo un botón). Acerico con agujas, carrete de hilo y una **ballena de costura** como vara flexible del arco (pendiente de confirmar).
- **Rampa:** un cartón casi vertical apoyado en la mesa baja. La aguja con hilo se clava en su base, el jugador tira y la base se desliza hacia él, de modo que queda inclinado como una rampa para subir. Esto resuelve el problema señalado por Codex de cómo llegar a la altura de la regla-puente.
- Mecánicas: cortar (aguja), **tirar** (aguja con hilo), pulsar (clavo) y teletransporte (canica + clavo con chicle).
- Duración estimada de 10–14 minutos, con tres recortes ordenados por si se excede.

**Pendiente de Roi:** objeto flexible del arco; bajar la canica 2 tirando con la aguja con hilo (recomendado) o cortando; orden de los recortes. Después se cierra como definitiva.

---

## Entrada 18 · 27/11/2026 · Últimas decisiones sobre el flujo definitivo provisional

**Participan:** Roi + Claude

**Decisiones de Roi:**
1. El objeto flexible del arco debe ser **más reconocible** que la ballena de costura.
2. La **aguja con hilo** (gancho para tirar) solo se usa al principio, porque el ovillo está ahí y no se transporta. La canica 2 se baja **cortando** su hilo con una aguja.
3. El orden de recortes de tiempo vale por ahora; si hace falta, se recortará más tarde.

**Trabajo realizado:** Claude actualizó `docs/4_historico/flujo_definitivo_provisional.md`. Propone como vara del arco una **aguja de tejer de bambú**, que se reconoce al instante, encaja en un costurero y se dobla un poco. La ficha la llama "Aguja de tejer" para distinguirla de las agujas de coser que se disparan. El carrete pasa a ser un **ovillo** que se queda en la zona 1. Las tablas de mecánicas y recursos quedan ajustadas.

**Pendiente:** que Roi revise y cierre el flujo como definitivo. Después, el mapa con medidas, la lista de objetos y el guion técnico.

---

## Entrada 19 · 27/11/2026 · Nueva vara para el arco

**Participan:** Roi + Claude

**Decisión de Roi:** descarta la aguja de tejer porque es demasiado grande. El objeto flexible no tiene que ser de costura, pero debe tener sentido en el taller y estar en el suelo de la zona inicial, para recogerlo sin buscar mucho.

**Propuesta de Claude:** una **brida de plástico** de 10 cm (a la escala del jugador, de unos 12 cm, equivale a un arco de 1,5 m). Es reconocible, flexible y recupera su forma. Alternativas: regla de plástico de 15 cm (demasiado larga y repite la regla de la zona 3) y hoja de segueta (menos conocida, con dientes). Se descarta el clip desdoblado porque no vuelve a su forma.

**Pendiente:** que Roi confirme la brida.

---

## Entrada 20 · 27/11/2026 · Arco provisional con un clip

**Participan:** Roi + Claude

**Decisión de Roi:** el arco provisional será un **clip** que el jugador abre arrastrando cada punta hacia un lado hasta darle forma de arco. Sustituye a la brida propuesta en la entrada 19.

**Trabajo realizado:** Claude actualizó la zona 0 de `docs/4_historico/flujo_definitivo_provisional.md` con la interacción del tutorial. El jugador agarra cada punta con una mano y las separa; un contorno muestra la forma final, y hay sonido metálico y vibración en los dos mandos. Si suelta antes, el clip se queda a medio abrir y puede continuar. El gesto enseña a usar las dos manos a la vez, como después el arco. Después, clip abierto + hilo = arco.

**Pendiente:** que Roi revise y cierre el flujo como definitivo.

---

## Entrada 21 · 27/11/2026 · Flujo definitivo, guía de objetos y carpeta ordenada

**Participan:** Roi + Claude

**Decisión de Roi:** el flujo queda cerrado. Pide la versión definitiva, unida y coherente, con una guía de uso de los objetos y de cuándo se desbloquea cada uno, y que todo quede guardado de forma ordenada, sin documentos sueltos en `docs/`.

**Trabajo realizado:**
- `docs/3_diseno/flujo_definitivo.md`: premisa, cuatro objetivos, reglas (mecánicas, movimiento, inventario, ayudas, fallos), mapa lógico, recorrido de las zonas 0–7, calendario de desbloqueos, tabla de fallos, ritmo y duración con recortes, y requisitos del enunciado cubiertos.
- `docs/3_diseno/guia_objetos.md`: cada objeto con qué es, dónde está, cuándo se desbloquea, cómo se usa, texto de su ficha de inspección y qué pasa al fallar.
- Reorganización de `docs/` (se mueven archivos, no se borra nada):
  - `docs/1_enunciado/`: enunciado del reto.
  - `docs/2_investigacion/`: respuestas de la investigación guiada.
  - `docs/3_diseno/`: documentos vigentes.
  - `docs/4_historico/`: borradores, propuestas y revisiones de Roi, Claude y Codex, con un índice cronológico en `docs/4_historico/README.md`.
- `README.md` y `docs/README.md` con el índice nuevo. Las rutas de esta memoria se han actualizado a la nueva estructura.

**Pendiente:** fecha de entrega, primera prueba en Quest 3 y siguiente fase de diseño (mapa con medidas, lista de modelos 3D y guion técnico).

---

## Entrada 22 · 27/11/2026 · Informe de Gemini y flujo corregido (versión 2)

**Participan:** Roi + Gemini + Claude

**Contexto:** Roi pidió a Gemini un informe de coherencia y lógica del diseño. Gemini señaló 24 hallazgos (7 críticos, 12 moderados y 5 menores). Roi pidió a Claude analizarlo, valorar si Gemini había malinterpretado ideas o escalas, plantear soluciones por pasos que mantuvieran las decisiones tomadas y pensaran en el mapa, y generar un flujo nuevo sin errores en una carpeta propia para terminarlo con Codex.

**Decisión de Roi:** la cuerda del arco pasa a ser una **goma elástica del costurero**, en lugar del hilo del ovillo. El clip da la forma y la goma guarda la energía. Como consecuencia, el ovillo se traslada a la zona 1, al pie del cartón, y solo sirve para la aguja con hilo.

**Trabajo realizado:** se creó `docs/5_correcciones/`:
- `00_informe_gemini.md`: el informe original, movido desde `docs/4_historico/` sin cambios.
- `01_lista_errores.md`: lista maestra de 31 puntos (los de Gemini separados en 29, más 2 que Gemini no vio), cada uno con valoración, gravedad revisada, estado y solución. Resultado: 22 reales, 5 parciales, 3 malentendidos (la canica como culata, la aguja con hilo de un solo uso decidida por Roi y la diferencia entre duración objetivo y estimada) y 1 que no es error (idioma).
- `02_soluciones_por_pasos.md`: solución detallada de cada punto.
- `03_cotas_y_mapa.md`: escala ×15 (el jugador pesa unos 20 g), alturas (suelo 0, mesa baja y repisa de la cajonera a 25 cm, alto de la cajonera a 49 cm, mesa de trabajo a 90 cm), planta, reglas de conexión, puntos seguros y zonas de caída. Es la base del mapa.
- `04_controles_confort_interfaz.md`: mapa de mandos de Quest 3 (la munición cambia con X, no con el joystick), opciones de confort, reaparición tras caídas e interfaz React.
- `05_flujo_corregido.md` y `06_guia_objetos_corregida.md`: versión 2 del flujo y de la guía.
- `07_prompt_para_codex.md`: encargo para que Codex revise la versión 2.

**Cambios principales de la versión 2:** la regla llega a una repisa intermedia de la cajonera y se baja al pasillo del robot por una escalera de cajones abiertos en la otra cara. El cartón mide 50 cm, sobresale de la mesa y tiene un asa donde se traba la aguja. El robot ocupa todo el ancho de su pasillo, que es el único camino, y deja una franja limpia que delata si el charco está fuera de su recorrido. Una base de carga quieta repite la pegatina. Las canicas se enlazan con una abajo, en una pata de madera, y otra en la diana, en cualquier orden. "Recoger canicas" desaparece tras el salto. El pestillo retiene la plomada elevada y toda su oscilación pasa sobre la bandeja (se eliminan el cajón y el carrete). El botón final pide 150 g. El rincón de inicio queda cerrado y cualquier caída devuelve al último punto seguro. La bolsa vuelve a tener 3 hilos. Se elimina la palabra "flecha". El objetivo 2 pasa a "Conseguir los clavos y aprender a usarlos". Se propone una fase 0 de prueba técnica antes del mapa.

**No se ha modificado** `docs/3_diseno/`: la versión 2 lo sustituirá cuando Roi la cierre.

**Pendiente:** revisión de Codex; cierre de la versión 2 por Roi; Roi confirma el modelo de visor y el idioma de la entrega y personaliza la investigación guiada; fase 0 en el visor.

---

## Entrada 23 · 27/11/2026 · Auditoría exhaustiva del flujo v2

**Participan:** Roi + Codex

**Encargo de Roi:** contrastar E01–E31, cotas, topología, recursos, estados, guía, mandos y viabilidad técnica de la v2. Aplicar solo correcciones evidentes que respeten decisiones; conservar `docs/3_diseno/`, preparar preguntas de cierre y commits locales como Roitxelo, sin push.

**Trabajo realizado:** se leyeron por orden README y 00–06 de `docs/5_correcciones/`, el diseño anterior y las entradas 12–22. Se redactó `08_revision_codex.md` con una fila por cada E01–E31 y 18 hallazgos nuevos N01–N18, gravedad, solución propuesta y necesidad de decisión de Roi. Se recalcularon escala ×15, masa ficticia, cartón a 35°, apoyos de la regla, peldaños y caída balística de la plomada. Se consultó documentación primaria de React Three XR, React Three Fiber y Meta, enlazada en el informe.

**Correcciones aplicadas:** en 03–06 se precisaron cálculos y unidades, estados de inspección frente a uso, recogida de canicas frente a aparición, bloqueo de cambios de munición durante tensión, recuperación sin duplicados, mensajes de canicas y charco, condiciones de puntos seguros y medición parcial frente a completa de duración. Se actualizó la lista maestra 01 mediante una tabla de reauditoría que sustituye las conclusiones antiguas sin borrar su historial. README enlaza el informe. No se modificaron los documentos de `docs/3_diseno/` ni se añadieron mecánicas sin aprobación.

**Resultado:** la v2 mejora la anterior pero no está lista para declararse libre de errores. Persisten problemas de paso con robot detenido, ausencia de cotas que prueben que no hay atajos, enganche de aguja en asa y garantía de recepción de la plomada tras cortar un hilo en movimiento. El control de montaje y el modo zurdo requieren concreción y prueba. El cartón de 50 cm sí alcanza la mesa de 25 cm a 35°: sobran 6,41 cm sobre el cartón, solo 3,68 cm en vertical. Los 8 cm de un cajón equivalen a un salto de 1,20 m percibidos. No se ha probado en Quest 3 ni medido el recorrido con usuarios.

**Pendiente de Roi:** preguntas de cierre en el apartado 7 del informe: paso del robot, consumo/retorno de portales, enganche de aguja con hilo, trayectoria de plomada, geometría y confort de cajones, secuencia de montaje/mandos y condición del botón final. Fuera del flujo quedan fecha y acceso a visor, idioma y personalización de la investigación. Los commits se dejan únicamente en local según el encargo.

---

## Entrada 24 · 27/11/2026 · Mecánica de fusión a dos manos (exploración)

**Participan:** Roi + Claude

**Idea de Roi:** para crear el arco (clip + goma elástica) y el clavo con canica (clavo + canica pegada con chicle), el jugador agarra un objeto con cada mano, junta las manos y mantiene unos 3 segundos mientras una pequeña animación los transforma en el objeto resultante, de forma parecida a encajar el proyectil en el arco. Pide investigar cómo lo hacen otros juegos VR y abordar posibilidades, sin cerrar el diseño. Lanzar otros objetos queda como última consideración.

**Trabajo realizado:** Claude creó `docs/6_mecanicas/fusion.md` con:
- Cómo lo resuelven Half-Life: Alyx, The Lab (Longbow), In Death, Elven Assassin, Job Simulator, Green Hell VR, tutoriales de arco en Unity y guías de Meta y Microsoft, con fuentes.
- Cuatro opciones de fusión: A (mantener, la idea de Roi), B (mantener + gesto final), C (instantánea) y D (sobre una superficie, como alternativa de accesibilidad). Recomendación: A con duración por receta (3 s el arco; 2 s y luego 1 s la canica) y D como alternativa.
- Aplicación al arco (recomendado: la animación de fusión abre el clip y engancha la goma, lo que sustituiría el gesto de abrir el clip) y al clavo-canica (recomendado: tocar el chicle con el clavo y fusionar después con la canica).
- Diferencia entre fusión (espera, resultado permanente) y encaje del proyectil (instantáneo), reglas, casos de fallo e implementación orientativa en React Three Fiber + `@react-three/xr` (recetas como datos, bucle en `useFrame`, hápticos y efectos).
- Apartado secundario sobre lanzar otros objetos.

**No se ha modificado** `docs/5_correcciones/` (en revisión por Codex y Gemini) ni `docs/3_diseno/`.

**Pendiente de Roi:** las cinco decisiones del apartado 10 de `fusion.md` (base de la fusión, variante del arco, variante del clavo-canica, duraciones y lanzar otros objetos). El código es un esquema sin probar: hápticos, distancia de unión y duración se validan en la fase 0.

---

## Entrada 25 · 27–30/11/2026 · Revisiones de Codex y Gemini y flujo v3

**Participan:** Roi + Codex + Gemini + Claude

**Contexto:** Roi pidió a Codex (`08_revision_codex.md`, entrada 23) y a Gemini (`09_segunda_auditor_a_de_coherencia_flujo_v2.md`) revisar la v2. Después pidió a Claude unir los dos informes, corregir lo que no toca sus decisiones, preguntarle lo que sí y redactar una v3 sin sobrescribir la v2.

**Decisión de Roi (30/11/2026):** el portal de canicas **se apaga al llegar arriba**: un solo salto, literal. Las caídas desde la mesa de trabajo devuelven a PS7.

**Trabajo realizado:**
- `10_lista_unificada_v3.md`: los hallazgos de Codex (N01–N18) y de Gemini (G01–G13) unidos en 23 puntos C01–C23, sin duplicados, con valoración y estado. Se corrigen las valoraciones de E02, E03 y E24 (pasan a reales) y de E04 y E10 (pasan a parciales). Gemini se equivocó en E30: el flujo definitivo sí decía 2 hilos en la zona 2.
- `11_flujo_v3.md` y `12_guia_objetos_v3.md`: flujo y guía v3.
- `13_cotas_y_mapa_v3.md`: física en metros percibidos (g normal), salto fijo de 1,0 m de altura y 1,8 m de alcance, tabla de desniveles frente a esos límites para descartar atajos, planta con el pasillo A–B–C, cálculo del péndulo y puntos seguros.
- `14_controles_confort_interfaz_v3.md`: mandos (gatillo para confirmar, menú solo con Y, modo zurdo en espejo), límite de proyectiles, reinicio y pérdida de sesión.

**Cambios principales de la v3:** abertura lateral a Z6, con el robot parado más allá de ella; tres cajones de 6 cm en columnas escalonadas y bajada por una pila de libros; calzo de la regla que asoma por un costado y se golpea de lado, con un hueco de 20 cm; aguja con hilo atada por el centro que se traba en un ojal; plomada de 6 cm sobre una bandeja de 4,5 m percibidos que la recoge siempre; botón que pide un peso sostenido; diana en un atril a 45°; antena luminosa visible desde el inicio.

**No se ha modificado** la v2 (01–08) ni `docs/3_diseno/`. Las 5 decisiones de `docs/6_mecanicas/fusion.md` siguen abiertas: el montaje del arco y del clavo-canica se mantiene como en la v2 y aparece marcado como pendiente.

**Pendiente:** decisiones de fusión, fase 0 en las Quest 3 (salto, arco, goma, clavo-canica) y cierre de la v3 por Roi. Fuera del flujo: investigación con sus palabras e idioma de la entrega.

---

## Entrada 26 · 30/11/2026 · Decisiones sobre la fusión y aplicación en la v3

**Participan:** Roi + Claude

**Decisiones de Roi** (apartado 10 de `docs/6_mecanicas/fusion.md`):
1. **Solo la opción A:** un objeto en cada mano, juntar las manos y mantener, con anillo, brillo, chispas y vibración creciente. Sin gesto final, sin fusión instantánea y sin fusión sobre una superficie.
2. **Arco (5.1.b):** fusión del clip cerrado con la goma; la animación abre el clip y engancha la goma. Desaparece el gesto de abrir el clip a mano (entrada 20).
3. **Clavo-canica (5.2.a):** se toca el chicle con el clavo y después se fusiona el clavo con chicle con la canica.
4. **Duraciones:** arco 3 s; clavo-canica 2 s la primera vez y 1 s las siguientes.
5. **Lanzar otros objetos:** sí a lanzar a mano (9.1) y sí a la aguja con hilo como fusión (9.3), de 2 s. Es obligatoria en el flujo; no se añaden más fusiones por ahora.

**Trabajo realizado:**
- `docs/6_mecanicas/fusion.md`: resumen de lo decidido al principio, opciones elegidas marcadas, nuevo apartado 5.3 (aguja con hilo), recetas del código con duración variable, reglas de lanzar a mano en el apartado 9 y apartado 10 con las decisiones.
- `11_flujo_v3.md`: nuevas reglas 3.6 (fusión, con la tabla de recetas) y 3.7 (lanzar a mano); zonas 0, 1 y 6 reescritas con la fusión; calendario de desbloqueos, tabla de fallos, requisitos y pendientes actualizados.
- `12_guia_objetos_v3.md`: montaje por fusión del arco, la aguja con hilo y el clavo-canica; fichas nuevas del clip, la goma, el ovillo, el chicle y las canicas; cabo suelto del ovillo; lanzar a mano sin efecto en los puzles.
- `14_controles_confort_interfaz_v3.md`: apartados de fusión y de lanzar a mano en el mapa de mandos.
- `10_lista_unificada_v3.md` (C14 pasa a ✅) y `docs/5_correcciones/README.md`.
- Se eliminan todas las marcas 🔀.

**Interpretaciones de Claude que Roi puede cambiar:** lanzar a mano vale en todo el juego (la recomendación inicial lo limitaba a la zona 0) y nunca resuelve un puzle. Si la aguja con hilo no entra en el ojal, vuelve junto al ovillo ya montada, sin repetir la fusión. Las canicas devueltas con "Recoger canicas" se vuelven a montar en 1 s.

**No se ha modificado** la v2 (01–09) ni `docs/3_diseno/`.

**Pendiente:** fase 0 en las Quest 3 (distancia de unión, duraciones, hápticos, umbral de lanzamiento, arco, saltos y clavo-canica) y cierre de la v3 por Roi.

---

## Entrada 27 · 30/11/2026 · Decisiones tras la revisión técnica de la v3

**Nota posterior:** la aplicación descrita en esta entrada fue revertida por petición de Roi; ver entrada 28. Se conserva como registro histórico, no como estado vigente del diseño.

**Participan:** Roi + Codex

**Decisiones de Roi:** las canicas recuperadas vuelven sueltas y hay que fusionarlas otra vez; una aguja con hilo que quede cerca se puede recoger sin cortarlo, y si resulta irrecuperable una acción con botón corta el hilo para volver a disponer de un cabo del ovillo y fusionar otra aguja. La aguja abandonada puede quedar decorativa con hilo o desaparecer. Roi aprueba el asentamiento final controlado de la plomada y aclara que no contemplaba poder colarse hacia Z6 con el robot activo.

**Trabajo realizado:** se actualizaron flujo 11, guía 12, cotas 13, controles 14 y mecánica de fusión con estas reglas; la lista 10 registra que el bloqueo físico/visual del acceso a Z6 aún debe concretarse. Para cortar el hilo se usa una acción contextual del menú de muñeca (Y y gatillo de confirmación), sin añadir un conflicto al mapa de botones. Se mantiene una sola aguja con hilo activa y se cancela su vuelo/anclaje al abandonarla. Recuperar canicas retira el clavo y el chicle antiguos, devuelve su identidad al cinto y exige nueva fusión de 1 s.

**Pendiente:** concretar cómo se impide físicamente el acceso anticipado a Z6 y cerrar los demás hallazgos de la revisión técnica. No se valida todavía el conjunto como listo ni se considera hecha la fase 0 en Quest 3. Cambios guardados en commit local como Roitxelo; sin push.

---

## Entrada 28 · 30/11/2026 · Reversión y archivo del informe y respuestas

**Participan:** Roi + Codex

**Petición de Roi:** revertir la aplicación de las decisiones del commit `9fa19dc` y entregar un informe Markdown con las respuestas tomadas. Añadió que también se guardase el primer informe de revisión v3 tal como fue enviado por chat.

**Trabajo realizado:** se revirtieron los cambios de `9fa19dc` en los archivos 10–14 y `docs/6_mecanicas/fusion.md`, devolviéndolos al estado anterior a ese commit. Se conserva el historial Git y la entrada 27, señalada como revertida. Se guardó `docs/5_correcciones/15_informe_codex_v3.md` con el texto original del informe enviado en el chat (veredicto, X01–X19 y cuatro preguntas), y `16_decisiones_roi_revision_v3.md` con las respuestas literales de Roi y su alcance, separadas de las concreciones técnicas que había añadido Codex.

**Estado:** las respuestas quedan documentadas, sin aplicarse al flujo, guía, cotas, controles ni documento de fusión. Los restantes hallazgos técnicos siguen abiertos. Commit local como Roitxelo, sin push.

---

## Entrada 29 · 30/11/2026 · Revisión unificada de la v3 y aplicación

**Participan:** Roi + Gemini + Codex + Claude

**Contexto:** Gemini (G01–G10, "listo con ajustes") y Codex (X01–X19 en `15_informe_codex_v3.md`, "no listo") revisaron la v3. Roi respondió a Codex en `16_decisiones_roi_revision_v3.md` (aplicación revertida en la entrada 28) y a Gemini por chat. Pidió unir los dos informes, aplicar las correcciones respetando sus decisiones y preguntarle solo lo imprescindible.

**Decisiones de Roi:**
- Clavo-canica recuperado (al fallar, lanzarlo o "Recoger canicas"): el clavo se descarta y vuelve la canica suelta, que hay que fusionar de nuevo.
- Aguja con hilo: si queda cerca se recoge; si no, se corta el hilo y queda un cabo nuevo para fusionar otra.
- Asentamiento final controlado de la plomada.
- No debe poder colarse nadie a Z6 con el robot en marcha.
- El arco solo se enfunda al soltarlo cerca de la cadera.
- El rayo sin arco lo decide Claude.

**Trabajo realizado:** `17_revision_v3_unificada.md` une los dos informes en R01–R21 (todos reales o parciales; X16 corrige un cálculo de Claude) y se aplican en:
- `13`: velocidad de los proyectiles (8–25 m/s); alcance del salto al subir (≈ 1,19 m) y separaciones de ≤ 4 cm entre cajones; posiciones del pasillo (el robot tapa siempre la abertura, umbral en modo descontrolado, parada con 1,75 m de margen, canica 1 hacia la abertura); superficies autorizadas por progreso; medición de caídas entre superficies; el salto como transacción; anclajes del disco y de la diana; ≥ 40 cm libres en Z7; péndulo recalculado (≈ 1,84 m < 2,25 m) y asentamiento.
- `14`: arco que se enfunda en la cadera y vuelve a los 2 s; rayo desde la mano que pulsa el gatillo (salvo la del arco); fichas fijas restauradas (E12); cierre atómico de la fusión; chicle propio de cada clavo; colisiones decorativas de lo lanzado; excepciones al límite de 24; recuperación de recursos especiales; "Cortar hilo" en el menú de muñeca; interrupciones comunes; progreso de la fusión fuera de Zustand.
- `11` y `12`: las mismas reglas en el recorrido, la tabla de fallos y las fichas, más la pista del costado de la goma y las fechas actualizadas.
- `docs/6_mecanicas/fusion.md`: §10 con las decisiones cerradas, reglas 8 y 9 (cierre atómico e interrupción), chicle por instancia y nota sobre el estado por fotograma.
- `10`: estado de los puntos C tras la revisión.

**Concreciones de Claude que Roi puede cambiar:** "Cortar hilo" como opción del menú de muñeca; la aguja abandonada desaparece; el umbral de la abertura en modo descontrolado; el arco soltado lejos de la cadera cae y no se lanza.

**Pendiente:** fase 0 en las Quest 3 (salto y separaciones, velocidad hasta la diana, fusión, arco, clavo-canica, lanzar a mano, CPU/GPU) y cierre de la v3 por Roi. Fuera del flujo: investigación e idioma. No se ha modificado la v2 (01–09) ni `docs/3_diseno/`.

**Nota (30/11/2026):** `docs/3_diseno/` sigue con la versión 1. Se le añade un aviso de que está desactualizada y se actualiza `docs/README.md`. La v3 se promoverá a `docs/3_diseno/` cuando Roi la cierre, tras la siguiente ronda de revisión.

---

## Entrada 30 · 30/11/2026 · Tercera revisión, v3 congelada y documentación reorganizada

**Participan:** Roi + Claude (informes de Gemini y Codex)

**Contexto:** Gemini (H01–H07) y Codex (`18_informe_codex_v3_r2.md`, Y01–Y12) revisaron la v3 tras R01–R21; los dos con el veredicto "listo con ajustes". Roi pidió analizarlos antes de integrar nada y preguntó si las revisiones estaban sirviendo o solo creaban errores que alejaban el juego de lo trabajado.

**Análisis de Claude** (`docs/4_historico/5_revision_3_cierre/19_analisis_ronda3.md`):
- Las dos primeras rondas encontraron errores reales que habrían roto el juego.
- La tercera rinde poco: de 19 hallazgos, 1 falso (Gemini no recibió la guía), 3 duplicados, 6 de programación, 4 de limpieza de texto y 3 de juego.
- Los 3 de juego nacían de concreciones de Claude: el umbral invisible del robot, "Cortar hilo" solo en el menú y la franja estrecha de la pata.
- Los puzles y las zonas de la v1 no han cambiado. Los cambios de mecánica son decisiones de Roi.

**Decisiones de Roi:**
1. Robot: una sola regla visible. Pisar la franja limpia con el robot en marcha hace que se gire, pite y se abalance, y se vuelve a lo alto de la cajonera.
2. "Cortar hilo" también apuntando al ovillo, que brilla cuando la aguja está perdida.
3. El clavo-canica se ancla en toda la pata hasta ~1,8 m percibidos.
4. Se paran las revisiones en papel. Antes de la fase 0, la documentación se ordena.
5. Aprueba la nueva estructura de carpetas.

**Trabajo realizado:**
- Decisiones aplicadas en flujo, objetos, cotas, controles y fusión, junto con la limpieza útil de la ronda 3:
  - esquema de `fusion.md` §8 sin Zustand por fotograma y con la instancia del clavo;
  - recuperación del clavo-canica en todos sus estados;
  - patrulla del robot en la guía;
  - velocidad mínima a la diana (≥ 16,1 m/s);
  - altura libre sobre los saltos (2,9 m);
  - silueta de enfundado en la cadera.
- Los puntos técnicos de Codex pasan a `07_implementacion_fase0.md`, fuera del flujo.
- **Reorganización** con `git mv`, que conserva el historial:
  - `docs/3_diseno/` contiene solo el diseño vigente, un documento por tema (01 flujo, 02 objetos, 03 cotas y mapa, 04 controles e interfaz, 05 fusión, 06 decisiones, 07 implementación y fase 0), con un índice.
  - `docs/4_historico/` guarda en orden el concepto, la v1, la revisión 1 y la v2, la revisión 2 y la v3, y la revisión 3 y el cierre.
  - Se eliminan las carpetas `5_correcciones` y `6_mecanicas`.
  - Se arreglaron todos los enlaces internos. Las rutas en texto de las entradas anteriores de esta memoria se dejan como estaban, por fidelidad histórica; el índice de `docs/4_historico/README.md` dice dónde está hoy cada archivo.
- Nuevo `06_decisiones.md`: registro cronológico de las 37 decisiones de Roi, con su estado y su entrada en esta memoria.
- Se guardan los informes de Gemini v3 (`15b`) y v3_r2 (`20`), que solo estaban en el chat.

**Pendiente:** fase 0 en las Quest 3 (lista en `07_implementacion_fase0.md`), mapa medido, investigación con palabras de Roi e idioma de la entrega.

---

## Entrada 31 · 30/11/2026 · Instrucciones para agentes y reparto del trabajo

**Participan:** Roi + Claude

**Contexto:** el trabajo se va a repartir entre varios agentes (programación, mapa, objetos y presentación). Roi pidió revisar la documentación vigente y el histórico y proponer unas instrucciones comunes. Recordó que se paran las revisiones en papel y que las reglas añadidas por los agentes habían generado problemas nuevos.

**Trabajo realizado:**
- `AGENTS.md` en la raíz: es la única fuente de instrucciones para cualquier agente. Recoge que `docs/3_diseno/` es la fuente de verdad y que el histórico no se lee salvo para contar el proceso. Prohíbe inventar mecánicas o reglas: ante un hueco, el agente para y ofrece opciones a Roi. Las decisiones de `06` no se reabren y las concreciones del agente se señalan aparte. Incluye los frentes de trabajo, el orden de los siguientes pasos, las reglas de Git (solo Roitxelo y sin coautores, sin `git add -A`, sin push) y el formato de esta memoria.
- `CLAUDE.md`: una línea (`@AGENTS.md`) para que Claude Code lea lo mismo.
- `README.md`: enlace a `AGENTS.md` en el índice.

**Decisiones de Roi:**
1. El código irá en `app/` y los documentos de producción en `docs/5_produccion/`.
2. Los nombres y comentarios del código irán en castellano.
3. Los agentes se abren dentro de `Experiencia_Inmersiva/`.

**Concreciones de Claude:** un solo `AGENTS.md` por ahora; cuando exista `app/`, tendrá el suyo con los comandos. No abrir muchos agentes en paralelo: hoy solo son independientes la fase 0 y la lista de modelos 3D.

**Pendiente:** fase 0 en las Quest 3, lista de modelos 3D, investigación con palabras de Roi e idioma de la entrega.

---

## Entrada 32 · 30/11/2026 · Informe descargable de cierre y propuesta de producción

**Participan:** Roi + Codex

**Trabajo realizado:** tras la auditoría de estado entregada por chat, Roi pide guardarla en Markdown y ampliar el análisis de la nueva estructura, AGENTS y CLAUDE, con propuestas de archivos y flujos para la siguiente etapa. Se guarda `docs/4_historico/5_revision_3_cierre/21_auditoria_cierre_y_propuesta_produccion_codex.md` y se enlaza desde el índice histórico. El informe recoge los hallazgos K01–K11, distingue el cierre documental de la entrega completa del enunciado y explica dónde se organiza cada tipo de información. Se releen las instrucciones y el estado actual del repositorio. No se aplican los hallazgos ni se cambia el diseño, AGENTS o CLAUDE.

**Decisiones de Roi:** pide el informe descargable y propuestas para organizar el trabajo posterior al cierre del flujo. No se registran decisiones nuevas sobre el juego ni aprobación de la estructura detallada propuesta.

**Concreciones de Codex:** el informe se archiva junto al cierre de la tercera revisión. Se propone desarrollar las ubicaciones ya decididas (`app/` y `docs/5_produccion/`) con instrucciones técnicas de la aplicación, estado de tareas, resultados de fase 0, mapa medido, inventario de recursos y licencias, integración por zonas, pruebas y entrega. Son propuestas documentadas, todavía sin aplicar. Se recomienda comenzar por el prototipo mínimo en Quest 3 y el inventario de recursos.

**Pendiente:** revisar la propuesta con Roi; encargar la fase 0 y la lista de recursos; realizar la limpieza documental de la auditoría si se solicita; investigación con palabras de Roi e idioma de entrega. El commit `826cc9b` sigue por delante de la referencia local de `origin/main`. Esta entrega se guarda en archivos locales, sin commit ni push.

---

## Entrada 33 · 30/11/2026 · Propuesta común de pasos hasta la entrega

**Participan:** Roi + Codex, con la propuesta de Claude enviada por Roi.

**Trabajo realizado:** Roi comparte los nueve pasos de Claude para cerrar una secuencia común con la propuesta anterior de Codex. Se guarda `docs/5_produccion/plan_comun.md`, se crea el índice de esa carpeta en la ubicación ya decidida y se enlaza desde `docs/README.md`. La secuencia cubre cierre documental, mínimo en visor, bancos de fase 0, inventario de recursos en paralelo, mapa en gris, integración por zonas, acabado visual y sonoro, pruebas completas y entrega. Se mantienen los criterios de prueba y las decisiones del diseño vigente.

**Decisiones de Roi:** solicita unificar las propuestas. Todavía no consta el visto bueno al plan común, la ejecución del cierre ni una autorización de push.

**Concreciones de Codex:** se distingue rendimiento inicial y rendimiento con el taller completo; el acabado de recursos acompaña a las zonas que ya funcionan; se separan los ajustes técnicos medidos de los cambios de experiencia que debe decidir Roi. Se conserva el hito propuesto por Claude de disponer del mínimo del enunciado antes de Navidad y la elección del alojamiento HTTPS en ese primer prototipo.

**Pendiente:** visto bueno de Roi al plan y ejecución del primer paso; confirmación de la fecha exacta de entrega de enero. No se aplica la limpieza de la auditoría, no se modifica el diseño ni se crea `app/`. Los cambios de esta tarea quedan en archivos locales, sin commit ni push.

---

## Entrada 34 · 30/11/2026 · Aprobación del plan común hasta la entrega

**Participan:** Roi + Claude

**Trabajo realizado:** Claude compara `docs/5_produccion/plan_comun.md` (entrada 33) con su secuencia de nueve pasos. Coinciden en el orden, las dependencias, el trabajo en paralelo del inventario de recursos y el hito de tener el mínimo del enunciado antes de Navidad. Lo que añade Codex (rendimiento inicial y con el taller completo, entornos de prueba separados, ajustes técnicos frente a cambios de experiencia y confirmar la fecha exacta de entrega) mejora la propuesta sin contradecir el diseño. Se marca el plan como aprobado en el propio plan, en `docs/5_produccion/README.md` y en `docs/README.md`.

**Decisiones de Roi:** "Compara en producción el archivo de plan_comun, aceptalo si te parece bien." El plan común pasa a ser el plan de trabajo del proyecto.

**Concreciones de Claude:** ninguna sobre el contenido del plan; solo cambia su estado.

**Pendiente:** paso 1 del plan (limpieza de la auditoría K01–K06 y A04–A09, cierre en MEMORIA y push cuando Roi lo pida); confirmar la fecha exacta de entrega de enero; investigación con palabras de Roi e idioma de la entrega.

---

## Entrada 35 · 30/11/2026 · Cierre de la etapa de concepto y diseño

**Participan:** Roi + Claude (con la auditoría de Codex, entrada 32)

**Contexto:** paso 1 del [plan común](docs/5_produccion/plan_comun.md). Claude y Codex auditaron por separado el estado del repositorio y llegaron al mismo veredicto: "cerrable con ajustes". La auditoría de Claude no se guardó en el repositorio; sus hallazgos (A01–A14) se resumen aquí.

**Trabajo realizado:** limpieza de texto, sin cambiar ninguna decisión ni ninguna cifra:
- `01_flujo.md`: el anclaje en la pata dice "hasta 1,8 m percibidos", no "hasta la altura de tus ojos" (los ojos están a 1,65 m) (K01); el resumen del inventario recoge todos los estados del clavo-canica, como en 04 (K02); el esquema dice "franja limpia" en lugar de "robot tapa B" (K03); el enlace "[14]" pasa a "controles" (K04); §8 recuerda que el objetivo es 10–12 min (decisión 6) y que la tabla de 10–14 es una estimación (A04).
- `03_cotas_y_mapa.md`: quitada la referencia a la altura de los ojos junto a 1,8 m (K01).
- `02_objetos.md`: quitada la marca 👤, que no se usaba y tenía otro significado que en 01 (A07).
- `05_fusion.md`: "nuestras recetas" (son tres), menciones a la v2 en pasado, nombre actual de controles, la recomendación del §9 marcada como superada por el §10, y fuentes caducadas señaladas (K04, K05).
- `06_decisiones.md`: una línea que remite las decisiones de organización a `AGENTS.md` y a la entrada 31 (A09).
- `AGENTS.md`: los valores ajustables son los que se prueban en `07` §2, en lugar de "los marcados 🧪" (A07), y se aclara que los códigos entre paréntesis son trazabilidad (A08).
- `15_informe_codex_v3.md` (histórico): las seis referencias finales apuntan a las rutas actuales (K06).
- Se borran `.git/stale-HEAD-lock` y `.git/stale-maintenance-lock`, que estaban vacíos (A02).
- Comprobación final: 346 enlaces locales, ninguno roto, y ninguna ancla rota en el diseño vigente.

**Decisiones de Roi:** "Completa el paso 1 sí." Se da por cerrada la etapa de concepto y diseño y se autoriza el push.

**Concreciones de Claude:** son correcciones de redacción y enlaces, así que no generan ninguna fila nueva en `06_decisiones.md`. La carpeta que contiene el repositorio se deja como está, con su Git vacío y el `.zip` (A03, K09): no forman parte del proyecto.

**Pendiente:** paso 2 del plan (mínimo del enunciado en las Quest 3 y alojamiento HTTPS); paso 4 en paralelo (inventario de recursos); confirmar la fecha exacta de entrega de enero; investigación con palabras de Roi e idioma de la entrega.

---

## Entrada 36 · 30/11/2026 · Paso 1 completado en el plan común

**Participan:** Roi + Codex

**Trabajo realizado:** Roi comunica «Paso 1 completado». Se releen AGENTS y las entradas recientes, que ya registran la aprobación del plan y el cierre en las entradas 34–35. Se comprueba que el repositorio estaba limpio y `main` coincidía con la referencia local de `origin/main`, en el commit de cierre `f7914fd`. Se actualiza `docs/5_produccion/plan_comun.md` para marcar el paso 1 como completado y retirar el texto que todavía lo describía como pendiente de visto bueno.

**Decisiones de Roi:** confirma que el paso 1 está completado. No encarga todavía la ejecución del paso 2 en este mensaje.

**Concreciones de Codex:** actualización del seguimiento; no se repite la limpieza ni se cambia el diseño.

**Pendiente:** encargo del paso 2 (aplicación mínima WebXR en Quest 3 y alojamiento HTTPS), inventario de recursos en paralelo, fecha exacta de entrega, investigación personal e idioma. Esta actualización queda en archivos locales, sin commit ni push.
