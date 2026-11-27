# Revisión exhaustiva de coherencia del flujo v2

**Fecha:** 27/11/2026 · **Revisor:** Codex · **Estado:** auditoría documental y matemática, sin prototipo ni prueba en Quest 3.

Se leyeron, en el orden solicitado, README, 00–06, los dos documentos de `docs/3_diseno/` y las entradas 12–22 de `MEMORIA.md`. `docs/3_diseno/` no se modifica. Se mantienen todas las decisiones de Roi enumeradas en el encargo. Las correcciones aplicadas se limitan a precisiones que no cambian esas decisiones. Las soluciones que cambian mecanismos o progresión quedan pendientes.

## Dictamen

**La v2 no se puede cerrar todavía como libre de errores.** Mejora la elasticidad del arco, la altura de llegada del puente, el orden de recursos y la terminología. Sin embargo, el paso tras detener al robot no está resuelto; la bandeja no está dimensionada para la trayectoria posterior al corte del péndulo; faltan cotas y límites de salto para demostrar que no existen atajos. La interacción de la aguja recta con el asa sigue sin un anclaje explicado.

“Corregido en texto” significa que los documentos describen una regla consistente. No demuestra que resulte cómoda, intuitiva ni físicamente reproducible. Las medidas orientativas bastan para detectar errores, pero no para certificar jugabilidad.

## 1. Comprobación individual de E01–E31

Abreviaturas: 02 = soluciones; 03 = cotas; 04 = controles; 05 = flujo v2; 06 = guía v2. “Sí” en decisión significa que queda una elección de diseño para Roi. Una prueba técnica pendiente no es por sí sola una decisión creativa.

| ID | Archivo y apartado | Problema y resultado de la comprobación | Gravedad | Propuesta / actuación | ¿Decisión de Roi? |
|---|---|---|---|---|---|
| E01 | 02/E01; 03/2–4; 05/Z4–5; 06/Cajonera | La repisa a 25 cm resuelve la contradicción original de niveles. Pero los cajones necesitan huella escalonada; seis descensos de 8 suman 48, no 49 cm. Tampoco se impide alcanzar la escalera posterior desde niveles inferiores. | Crítico | Dimensionar ambas caras y cerrar cotas exactas y volúmenes; mantener tres cajones de subida. Señalado en 03, sin inventar otra ruta. | Sí |
| E02 | 02/E02; 03/2; 05/Z1; 06/Cartón y aguja con hilo | El cartón alcanza el borde. No se explicaba la unidad del sobrante; una aguja recta atravesando un asa no se vuelve transversal ni queda enganchada por sí sola. | Moderado | Cálculo añadido en 03; mantener aguja con hilo y pedir aprobación del enganche. No cambiar a corte ni transportar ovillo. | Sí |
| E03 | 02/E03; 03/tabla escala; 05/Z0; 06/Clip-goma | Goma resuelve almacenamiento de energía por decisión de Roi. Una cuerda libre de 10 cm entre puntas separadas 9 queda floja; no se distingue longitud de la goma sin tensar, estirada o perímetro de una goma cerrada. | Moderado | Elegir longitud útil menor que la separación, fijar pretensión y recorrido máximo en prototipo. Mantener clip abierto a dos manos y goma. No cambiar medidas del arco por suposición. | No |
| E04 | 02/menores; 04/Canica; 05/Z6; 06/Canicas | La culata de canica es conceptualmente posible; la muesca de chicle no prueba que la esfera quede centrada y pegada al acelerar ni cómo se sujeta durante tensión. | Moderado | Mantener ubicación elegida y prototipar unión, apoyo y salida; un único objeto cinemático puede abaratarlo. La valoración “malentendido” no equivale a solución física demostrada. | No |
| E05 | 02/E05; 03/1–2; 05/Z7; 06/Máquina | ×15 es consistente salvo redondeo 33 cm→5 m. Masa y fuerza estaban confundidas en “150 g de presión”. Comparar masa del jugador con umbral no prueba que no pueda pulsar con las manos. | Moderado | Corregidos 4,95 m y fuerza equivalente a 150 g ≈1,47 N. Definir recorrido, rigidez y contactos aceptados del botón; ver N12. | Sí |
| E06 | 02/E06; 03; 05/Z7 y fallos; 06/Plomada | Retención lateral explica iniciar oscilación. Pero la plomada conserva velocidad horizontal al cortar: toda la oscilación sobre bandeja no garantiza toda la caída dentro. No hay dimensiones. | Crítico | Dimensionar bandeja para toda trayectoria balística o aprobar una guía de caída controlada. Mantener plomada, pestillo y embudo. No añadir plomadas infinitas. | Sí |
| E07 | 02/E07; 04/1; 05/3; 06/Clavos-canicas | X elimina choque con joystick. Faltaban tipos aún bloqueados y cambio con canica o aguja con hilo cargada. Rayos/manos/zurdos sin cerrar. | Moderado | Corregidos bloqueo de X por estado y prioridad de menú en 04; faltan gestos completos de N07. Prueba de mandos. | Sí |
| E08 | 02/E08; 03/cajones; 04/2; 05/3.2 | Viñeta y parábola no garantizan comodidad. 8 cm son 1,2 m percibidos por salto. El texto decía que un fundido temprano no contradice a Roi sin tener aprobación. | Moderado | Retirada esa afirmación en 04. Probar saltos ordinarios y asistidos; cualquier sustitución por fundido requiere Roi. | Sí |
| E09 | 02/E09; 03/4; 04/3; 05/3.5 y 7; 06 | La excepción ≤8 cm podía validar suelo prohibido. PS5 por mera llegada podía premiar un atajo o registrar un cajón que se cierra. | Crítico | Corregido: solo superficies autorizadas; guardar apoyo estable y requisitos satisfechos. Faltan volúmenes dimensionados; no se certifica aún ausencia de atajos. | No |
| E10 | 02/menores; 04/1; 05/Z1; 06/Aguja con hilo | Uso único es una decisión consciente. Un hilo dibujado abarata el gesto; no resuelve enganche ni fuerza al mover cartón. | Moderado | Respetar uso único; especificar anclaje E02 y mapear escala del gesto de 30 cm. Ver N06. | Sí |
| E11 | 02/E11; 03/3; 05/Z5; 06/Robot | “Ocupa todo el ancho” no impide correr detrás, saltar sobre él ni avanzar con recuperación. Una vez parado, sigue ocupando todo el paso. | Crítico | Fijar bloqueo de recorrido activo y lugar donde queda el robot al pararse, dejando paso transitable. No dar por resuelto con el ancho. | Sí |
| E12 | 02/menores; 04/3.1; 05/Z5; 06/Robot | Base de carga estática y ficha fija resuelven apuntado móvil. Regla de resaltar solo objetos utilizables podía impedir inspeccionar la pista. | Menor | Añadida separación inspección/acción en 04–06. Probar distancia, oclusión y tamaño de letra. | No |
| E13 | 02/menores; 05/Z5; 06/Botella | “El robot nunca llega hasta aquí” contradice que llega en segundo modo. Franja y botella fuera de recorrido normal sí son coherentes. | Menor | Corregida ficha en 05 y 06: normal no llega, descontrolado sí. | No |
| E14 | 02/menores; 04/menú; 05/1,6,7; 06/Canicas | Reinterpretar “un salto” como “un par” permitiendo retorno no está aprobado. Ocultar Recoger no limita número de viajes. Calendario hacía recuperable canica 1 hasta final, pero no la 2. | Moderado | Calendario sincronizado; viaje de vuelta marcado pendiente. PS7 resuelve caídas arriba sin necesitar segundo viaje. | Sí |
| E15 | 02/E15; 03/portal; 05/Z6; 06/Canicas | Orden libre está descrito; ficha decía cualquier madera/corcho mientras solución pide pata+diana. Dos arriba tampoco tenían mensaje correcto. Faltaba vuelo durante recuperación. | Moderado | Sincronizados anclajes, mensaje para ambos errores, cancelación atómica y bloqueo durante fundido en 04–06. Aún falta cota del portal inferior accesible. | No |
| E16 | 02/E16; 04; 05/Z0–1; 06/Ovillo | Quitar ovillo de Z0 evita solución adelantada. “Solo se resalta lo utilizable” hacía imposible inspeccionar ovillo aún no combinable; goma antes de clip abierto no tenía estado. | Moderado | Corregidos niveles de inspección/uso, clip parcial y bloqueo de combinación en 04–06. | No |
| E17 | 02/menores; 05/3.1; 06 | No hay flecha base en v2. “No hay flechas” es una negación, no un objeto residual. | Menor | Conforme. Proyectil general y aguja/clavo particulares. | No |
| E18 | 02/menores; 05/Z5; 06/Botella | Solo aguja en los tres archivos. Un clavo podría perforar plástico real; aquí es una regla de juego explícita. | Menor | Conforme; conservar reacción de rebote y punto frágil visible. | No |
| E19 | 02/menores; 05/Z0 y 6; 06/Acerico | Agujas al recoger acerico, disparo con arco: coherente. | Menor | Conforme; se explicita condición de ambos requisitos y no duplicar inventario. | No |
| E20 | 02/menores; 05/Z6 y 6; 06/Chicle | Chicle fijo desde Z6, no recompensa del hilo. | Menor | Conforme. Recoger canicas no debe necesitar otro paquete. | No |
| E21 | 02/menores; 06/secciones 2–3 | Ovillo, chicle y diana ya están en escenario. | Menor | Conforme. | No |
| E22 | 02/menores; 05/8 | Objetivo y estimación no son contradicción literal, pero no garantizan plazo. Medir Z0–3 no valida el total; primer recorte afecta Z6. | Moderado | Corregido criterio de medición parcial y completa en 05; no aplicar otro orden de recortes. | No |
| E23 | 02/E23; 05/11; 01/resumen | Falta prototipo físico real. Roi ya identificó Quest 3; el informe no prueba incompatibilidad por falta de modelo. Resumen dice que nada bloquea mapa, pero 02/05 exigen fase 0 antes del mapa medido. | Crítico | Fase 0 sigue pendiente; comprobación de unidad/navegador, no volver a pedir elegir modelo. Corregido 05/11. Ver N18. | No |
| E24 | 02/E24; 04/4; 05/9 | Interfaz React sí aparece. Prioridades entre UI, inspección, tiro y salto estaban sin definir. Reinicio/suspensión tampoco. | Moderado | Añadida prioridad de entrada en 04. N07 y N17 siguen pendientes de especificación/prueba. | Sí |
| E25 | 01; investigación | Investigación personal pendiente, ajena al flujo. | Moderado | Roi reescribe con sus palabras; no se marca completada por esta auditoría. | Sí |
| E26 | 01; 05/10; memoria 20–22 | Clip fue provisional en 20 y flujo cerrado en 21; se puede mantener como diseño acordado, con prueba técnica pendiente. | Menor | Conforme; “definitivo” no significa prototipo validado. | No |
| E27 | 02/menores; 05/2 | Objetivo incluye aprender a usar los clavos en Z2–4. | Menor | Conforme. | No |
| E28 | 01; 05/11 | Idioma no es error de flujo. | Menor | Confirmar con profesor; mantener castellano en esta revisión. | Sí |
| E29 | 01; cabecera MEMORIA | Ruta visible y destino actuales coinciden en `docs/1_enunciado/`. | Menor | Comprobado. | No |
| E30 | 02/E30; 05/Z2 y 8; 06/Bolsa | Tres hilos activos; dos solo en segundo recorte. | Menor | Conforme; precisada conservación de cortes parciales. | No |
| E31 | 02/E31; 03/3–4; 05/mapa | Cerrar inicio con muebles no basta sin alturas, huecos, saltos y coordenadas. Reaparición PS5 desde pasillo puede adelantar al jugador que lo alcance de otro modo. | Crítico | Requisitos de checkpoints añadidos a 03; verificar colisiones y atajos desde cada plataforma antes de cerrar mapa. | No |

### Justicia de las valoraciones de Claude

E02 es parcial respecto a las medidas que Gemini supuso, pero no respecto a la necesidad real de cálculo y enganche. E03 era un error real del arco con hilo de algodón: elegir goma lo corrige sin demostrar que el clip fuera elástico. E04 es una solución estilizada posible, no un malentendido demostrado; su montaje se debe probar. E10 es una decisión de Roi, pero eso no elimina su coste ni su asimetría respecto al principio de reutilización. E22 distingue correctamente objetivo y estimación; sigue siendo un riesgo real de alcance. E26 exige leer la entrada 21 además de la 20. E23 mezcla un riesgo real de alcance con una confirmación de modelo que Roi ya dio. E18 merecía menor gravedad como discrepancia de reglas, aunque podía eliminar el cambio de munición si no se corregía.

## 2. Hallazgos nuevos

| ID | Archivo y apartado | Problema | Gravedad | Propuesta / actuación | ¿Decisión de Roi? |
|---|---|---|---|---|---|
| N01 | 03/1 y 04/postura | No había convención entre cm reales, escena, cámara y mandos. Escalar mundo y rig a la vez duplica la escala y altera alcance. | Moderado | Añadida convención 1 unidad=1 m percibido, taller ×15 y seguimiento natural. Masa ficticia se distingue de física del avatar. | No |
| N02 | 03/2; 05/Z4 | Tres cajones alineados en una misma cara pueden taparse al abrir; no forman escalera solo por tener cotas distintas. Faltan profundidad, retranqueo y espacio para cabeza/arco. | Crítico | Sección dimensionada con cajones escalonados; 1,2 m percibidos de alzada requiere salto real de juego, no autostep. No se decide otra escalera. | Sí |
| N03 | 03/2–3; 05/Z5 | Robot 34 cm frente a pasillo de “5 m percibidos” (33,33 cm) no cabe literalmente. Parado sigue bloqueando el mismo ancho. | Crítico | Holgura mayor que 34 cm; decidir posición final o superficie transitable del robot detenido. Enlazado a E11. | Sí |
| N04 | 03/2,3; 05/premisa | Mesa a 90 cm puede ocultar máquina a observador con ojos a 12 cm. Una lámpara visible no prueba visibilidad de la máquina. | Moderado | Comprobar rayos de visión y posición del aparato en borde o altura, conservando máquina en la mesa. | No |
| N05 | 03/tabla; 05/Z0 | Goma de ~10 cm con arco de 9 no define cuerda tensa; anillo y longitud útil se confunden. | Moderado | Ver E03; calibrar goma y topes de tensión sin cambiar el clip aprobado. | No |
| N06 | 02/E10; 04/1; 05/Z1; 06/aguja | Aguja recta que pasa por asa puede salir al tirar. Un tirón de mano de 30 cm percibidos equivale a 2 cm del taller, pero la base se desplaza unos 31–34 cm reales. No se especifica ganancia/animación ni estado de soltar hilo. | Moderado | Aprobar anclaje transversal estilizado o fijación visible manteniendo aguja con hilo. Usar umbral de gesto para animación, no arrastre 1:1 ni cuerda física. | Sí |
| N07 | 04/1–2; 05/Z0,Z1,Z6 | Dos manos en goma y dos puntas no dejan mano para sostener clip. Rayo indefinido al llevar proyectil, grip sirve a tirar y disparar, modo zurdo “intercambia manos” sin decir si mueve sticks o botones. Mirar muñeca puede abrir menú al tensar. | Moderado | Prioridad de soltar/tiro y menú corregida. Aprobar secuencia de encajes asistidos y rayo de mano libre; definir mapa zurdo físico y activación de muñeca antes de implementarlo. | Sí |
| N08 | 05/3.4; 06/Ovillo y estados | Solo resaltar usable elimina inspección de algo aún bloqueado y no impide impactos físicos. | Moderado | Corregido inspeccionable/activable y guardia de corte en 04–06. | No |
| N09 | 05/6; 06/resumen | Parar robot o cortar hilo hacía entrar canica al inventario sin recogerla, mientras recorrido pide bajar a por ella. | Moderado | Corregido aparición separada de recogida; transición al cinto idempotente. | No |
| N10 | 05/Z6; 06/Canicas | Recuperación durante vuelo puede duplicar canica; dos arriba no tenían respuesta; patas válidas podían estar demasiado altas para entrar en disco. | Moderado | Cancelación atómica y mensajes corregidos; fijar anclajes inferiores con centro accesible y espacio libre en mapa. | No |
| N11 | 03; 05/Z7 | Péndulo “lento” a escala real no está demostrado: un hilo de 20 cm tiene periodo ~0,90 s, no varios segundos. Escalar gravedad a la vez cambia el juego. | Moderado | Aprobar balanceo ralentizado y caída guiada/animada o dimensionar trayectoria física completa; no alterar la cámara ni la escala. | Sí |
| N12 | 05/Z7; 06/Máquina | Avatar 20 g puede empujar con manos o disparar ilimitados clavos a botón de 150 g; no se explica por qué únicamente plomada lo activa. | Moderado | Definir regla de contacto sostenido con peso y protección del pulsador; presentar ficción coherente. No asumir que masa de avatar equivale a fuerza máxima. | Sí |
| N13 | 05/fallos; 06/objetos | Clip, goma o canica dejados fuera de alcance; canica rodando desde robot/bandeja; estados parcialmente resueltos no tenían recuperación completa. | Moderado | Canicas fuera de alcance devueltas al cinto y estados parciales precisados. Aplicada también reposición de clip y goma fuera de alcance conservando su estado parcial; sin copias. | No |
| N14 | 05/3.5; 06/Bolsa | Munición ilimitada + proyectiles que quedan clavados sin retirada puede hacer crecer geometría/cuerpos indefinidamente; lluvia sin límite o canica en polvo puede perderse. | Moderado | Límite de proyectiles visuales, reciclado de antiguos, montañita estática tras lluvia breve y canicas con posición de reposo alcanzable. No simular cada clavo del alijo. | No |
| N15 | 03/4; 05/fallos | “Hasta un peldaño” sin superficie autorizada permite aterrizar fuera de ruta y saltarse pruebas. Checkpoints contados como 8 son 10 al separar PS4a–c. | Moderado | Corregida excepción y cómputo; guardar solo apoyo estable con requisitos satisfechos. | No |
| N16 | 06/guía; 05/Z0 | Carrete vacío de práctica aparece solo en flujo; charco tiene ficha sin entrada de guía. | Menor | Añadidas ambas entradas en 06, sin nuevos desbloqueos ni mecanismos. | No |
| N17 | 04/React; 05/final | “Jugar otra vez”, pausa, pérdida de seguimiento y salida de sesión no definen reset. Cambio de tamaño final puede duplicar ×15 o dejar perfil de 12 cm para la siguiente partida. | Moderado | Reinicio atómico del estado, inventario, anclajes y escala; suspender simulación al perder sesión; volver a lugar seguro al reanudar. Prueba de integración. | No |
| N18 | 01/final; 02/E23; 05/11 | “Ninguno bloquea el mapa” contradice fase 0 antes de mapa medido; Z0 no demuestra mínimo si no se sirve por HTTPS y entra realmente en immersive-vr. | Moderado | Distinguir croquis conceptual de mapa medido y exigir prueba XR antes de construir. No marcar fase 0 hecha por documentarla. | No |

## 3. Cálculos y comprobaciones espaciales

Con H=25 cm, L=50 cm y θ=35°: distancia sobre cartón hasta el canto = H/senθ = **43,586 cm**; separación base-mesa = H/tanθ = **35,704 cm**. Sobra L−H/senθ = **6,414 cm** sobre el cartón, cuya altura vertical es **3,679 cm**. La geometría es posible. El apoyo debe impedir que siga deslizando; para subir al tablero se sale por el apoyo y se deja el sobrante fuera de la zona de paso. Con la punta inicialmente a unos 49 cm de alto, la base estaría a unos 5,08 cm del pie: la traslación hasta posición final sería ~30,63 cm. Estos valores no demuestran que una aguja se ancle ni que un avatar de 20 g arrastre el cartón; masa, espesor, fricción y tope no están dados.

Cotas ×15: 25→3,75 m; 33→4,95; 41→6,15; 49→7,35; 70→10,5; 90→13,5. Cada subida de 8 cm equivale a **1,20 m** para una persona percibida de 1,80 m. El descenso necesita exactamente 49 cm acumulados y superficies con avance horizontal, no cajones del mismo fondo superpuestos. Sin velocidad, altura máxima de salto, radio de cápsula y anchura de cajón no se puede concluir que sea jugable ni que se impida saltar del primer cajón a los de bajada.

Regla 30 cm / hueco 25: apoyo de 2,5 cm por extremo, sin margen para error de caída. Falta anchura y soporte del giro inicial. Suelo bajo hueco debe activar recuperación antes de poder salir a otra ruta. El salto asistido debe validar superficie, línea libre y prerequisitos; no puede apuntar a PS5 desde PS3.

Robot Ø34 cm →5,1 m percibidos; altura9→1,35 m. Cabe en pasillo de más de 34 cm. Ese pasillo aún puede tener margen para un avatar muy pequeño o permitir saltar su altura: se necesita demostrarlo con cápsula y alcance de salto, no solo con texto. Al detenerse, un obstáculo de pared a pared continúa siendo obstáculo. Esta es una dependencia de progreso bloqueante.

Plomada: 67,5 kg/15³=20 g. Plomada de 200 g pesa diez veces esa masa; fuerza de botón equivalente a 150 g=1,4715 N. Al cortar, x_impacto=x_corte+v_x·t y y_impacto=y_corte+v_y·t−g·t²/2. La bandeja debe cubrir el conjunto de **impactos**, no solo x_corte. Como ejemplo de fallo de la garantía original, con hilo 20 cm, amplitud30° y bandeja 80 cm más abajo: cerca del punto bajo v≈0,725 m/s y la caída tarda≈0,404 s; puede recorrer≈29 cm horizontales después del corte, frente a 10 cm de semiancho proyectado del balanceo. Es un ejemplo matemático, no medidas propuestas para el juego.

## 4. Topología y estados que hay que probar

| Secuencia de intento | Resultado exigido | Situación actual |
|---|---|---|
| Rodear costurero, saltar caja/bata o subir cartón aún vertical | Permanecer en inicio; sin PS1 ni progreso | Faltan barreras/cotas; prueba pendiente |
| Saltar mesa→repisa con regla levantada | No cruzar antes de activar calzo | Faltan alcance y anchura efectiva del hueco |
| PS3→cajón superior / escalera posterior sin abrir los tres | No adelantar PS5 | Huella y obstrucciones pendientes |
| Caer de PS1 o PS4 sobre suelo contiguo | Recuperar mismo checkpoint permitido | Regla corregida; volúmenes pendientes |
| Bajar con robot activo y correr tras él | No alcanzar PS6 ni canicas anticipadamente | El pasillo por sí solo no lo garantiza |
| Detener robot y avanzar por pasillo | Camino libre y canica 1 alcanzable | Bloqueado hasta decidir posición del robot parado |
| Hacer caer canica 2 desde la cajonera mediante tiro lejano | Puede caer, pero recogerla requiere camino resuelto; sin inventario remoto | Recogida separada ya precisada |
| Entrar a portal con una canica o dos al mismo nivel | Ningún salto; recuperación disponible | Regla precisada en 05–06 |
| Recuperar justo cuando entra segundo proyectil | Como máximo dos canicas; ningún impacto posterior las duplica | Cancelación atómica documentada; prueba pendiente |
| Caer tras llegar arriba | PS7; sin necesidad de recuperar canicas ni otro salto | Regla coherente |
| Cortar hilo retenido / acertar varias veces al final | Sin corte antes del pestillo; una activación final | Guardia explícita añadida; prueba pendiente |

La lista maestra E09 dice “pasillo activo = PS5” como si ya se hubiese llegado allí. Un jugador que lograse un atajo desde el inicio no debe obtener PS5 por tocar el pasillo. Las recuperaciones usan exclusivamente checkpoints previamente conquistados, guardados con prerequisitos.

## 5. Coherencia literal entre 05 y 06

La búsqueda de términos se revisó en contexto. Ya no hay cuerda de hilo para arco, botón de 2 kg, cajón receptor ni carrete dispensador de plomadas en las reglas activas. “Carrete vacío” en Z0 es un blanco de práctica distinto; se añadió a la guía. “2 hilos” aparece únicamente en el segundo recorte autorizado y no debe borrarse. “Cajón” designa peldaños; “hilo” sigue siendo correcto para ovillo, bolsa, bandejita y plomada.

Se corrigieron: ficha de canicas que permitía cualquier madera; ficha absoluta “nunca llega”; recuperación desigual de canicas en calendario; resalte que impedía inspeccionar estados bloqueados; aparición confundida con recogida; excepción de caídas; fuerza expresada como presión. 02 conserva la solución auditada y **contradice todavía** los estados revisados E14, E15 y la suficiencia de E06/E11; no se presenta como una especificación cerrada. La sección de reauditoría de 01 prevalece sobre sus antiguos ✅.

## 6. Coste técnico y forma de abaratar sin alterar las decisiones

| Sistema | Riesgo de implementación | Implementación acotada |
|---|---|---|
| Clip, goma y arco a dos manos | Poses, dos agarres, seguimiento perdido y uso sentado | Deformación entre pocas formas y agarres por puntos; goma visual con longitud limitada; un proyectil encajado a la vez; validar como primer prototipo. |
| Aguja con hilo | Cuerda completa, nudos y fricción costarían mucho | Línea con pocos segmentos; anclaje por evento válido; tirón detectado en coordenadas de la mano dispara animación de rampa. Su fijación visual requiere Roi. |
| Cajones y saltos | Colisiones en superficies que se mueven, asistencia que atraviesa obstáculos | Cajones animados con colisión cinemática; solo habilitar aterrizaje estable tras apertura. Salto asistido continuo valida siguiente peldaño y barreras; sin fundido temprano añadido. |
| Robot y líquido | Navegación general, colisiones y fluidos innecesarios | Dos trayectorias fijas, estados normal/descontrolado/parado, intersección con charco estático, chorro opaco corto. La posición final transitable requiere resolver E11. |
| Canicas/portal | Renderizar vista del destino y recursión sería costoso | Objetos de anclaje A/B, validez por zona, disco opaco/emisivo y fundido. Ningún render del otro lado. Desplazar el origen XR preservando offset de cabeza y orientación; no poner la cabeza en el punto exacto del impacto. |
| Plomada | Física libre no da garantía de caer dentro | Oscilación analítica; tras corte usar trayectoria que la bandeja capture. Cualquier guía o ralentización que cambie la lectura física se aprueba con Roi. |
| Inventario/React | Guardar todas las posiciones en estado React por fotograma multiplica trabajo | Zustand para eventos discretos; refs/useFrame para animación y poses; delta de tiempo y grupos reciclados para proyectiles/lluvia. |

Fuentes primarias consultadas el 27/11/2026: [React Three XR: gamepad](https://pmndrs.github.io/xr/docs/tutorials/gamepad), [React Three Fiber: rendimiento](https://r3f.docs.pmnd.rs/next/advanced/pitfalls), [Meta: confort de locomoción](https://developers.meta.com/vr/design/locomotion-comfort-usability/), [Meta: rendimiento WebXR](https://developers.meta.com/vr/documentation/web/webxr-perf-workflow/). Apoyan herramientas y riesgos, no validan nuestro prototipo. El ejemplo de locomoción de IWSDK no es un controlador listo para instalar en React Three XR.

## 7. Preguntas para Roi antes de cerrar v2

1. **Robot:** ¿cómo deja paso al detenerse: se aparta hacia un lateral ensanchado o queda como una superficie que se puede atravesar/subir? ¿Debe impedirse bajar al pasillo mientras esté activo, o quieres que se pueda intentarlo con riesgo de ser alcanzado? El bloqueo debe funcionar sin premiar atajos.
2. **Canicas:** cuando dices un solo salto, ¿el enlace se consume tras llegar a la mesa o permites regresar? Mantener PS7 permite recuperar caídas sin un segundo viaje.
3. **Aguja con hilo:** ¿aceptas que la aguja gire y se trabe transversalmente al atravesar el asa, con una pequeña animación explícita? Conserva aguja, ovillo fijo y gesto de tirar; evita que una aguja recta atraviese el agujero sin enganche.
4. **Plomada:** ¿aceptas balanceo ralentizado y caída guiada por animación hacia el embudo, o quieres trayectoria física y una bandeja dimensionada para recoger cualquier corte? La garantía de no caer fuera debe mantenerse.
5. **Cajones:** ¿aceptas concretar los tres de subida como peldaños con huellas escalonadas y dimensionar la bajada posterior sin acceso lateral desde abajo? Mantendríamos los tres disparos y saltos. Si el salto real de 1,2 m percibidos resulta incómodo, ¿qué adaptación quieres evaluar antes de cambiar la mecánica?
6. **Montaje y mandos:** ¿aceptas un encaje asistido que sostenga el clip al colocar la goma y un menú de muñeca activado con botón durante acciones a dos manos? Hay que concretar también si modo zurdo intercambia solo manos de herramienta o también sticks y botones.
7. **Botón final:** ¿aceptas que exija un peso sostenido sobre la bandeja y que los impactos de clavo no lo activen? ¿Qué protección visible impide que se pulse directamente con las manos sin quitar sentido a la plomada?
8. Fuera del flujo: ¿fecha exacta y acceso a Quest 3 para fase 0? ¿Idioma de entrega confirmado? La investigación con palabras propias sigue siendo tarea personal pendiente.

Estas preguntas no autorizan ninguna sustitución de las decisiones de Roi. La v2 continúa abierta hasta resolverlas y verificar el prototipo.


## 8. Comprobaciones efectuadas y límites

Se recalcularon conversiones, masa por semejanza, trigonometría del cartón, apoyos de regla, alzadas, suma de tiempos y ejemplo balístico. Se buscaron los términos residuales en 03–06 y se contrastaron sus usos, no se borraron coincidencias legítimas. Se verificó cobertura de los 31 IDs y existencia de enlaces locales; se revisó el diff para confirmar que `docs/3_diseno/` permanece intacto. No hay código de aplicación en esta corrección y no se simularon pruebas de Quest ni de usuarios. Las filas abiertas son límites reales de la conclusión, no errores ya corregidos.
