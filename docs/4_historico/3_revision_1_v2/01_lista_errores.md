# Lista de errores del informe de Gemini

**Fuente:** [informe de Gemini](00_informe_gemini.md) (27/11/2026), sobre `docs/3_diseno/flujo_definitivo.md` y `docs/3_diseno/guia_objetos.md`.
**Revisión:** Claude, 27/11/2026. Roi pidió valorar también si Gemini malinterpretó ideas o escalas.

Gemini contó 24 hallazgos. Aquí se separan los que mezclaban varios problemas (29 en total) y se añaden 2 que Gemini no vio (E30 y E31).

## Cómo leer la tabla

- **Valoración:** *Real* (el error existe), *Parcial* (hay algo real, pero Gemini lo exagera o supone algo que el diseño no dice) o *Malentendido* (Gemini interpretó mal una idea o una decisión de Roi).
- **Gravedad revisada:** la nuestra, que a veces no coincide con la de Gemini.
- **Estado:**
  - ✅ **Resuelto en v2**: la solución ya está escrita en el [flujo corregido](05_flujo_corregido.md) y la [guía corregida](06_guia_objetos_corregida.md).
  - 🧪 **Prueba en Quest**: la solución está escrita, pero hay que confirmarla en el visor.
  - 👤 **Pendiente de Roi**: necesita una decisión o una tarea de Roi.
- **Detalle:** solución por pasos en [02_soluciones_por_pasos.md](02_soluciones_por_pasos.md).

## Tabla

| ID | Hallazgo | Informe | Gemini | Valoración | Revisada | Estado | Solución en una línea |
|---|---|---|---|---|---|---|---|
| E01 | Alturas incoherentes entre mesa baja, cajonera y suelo (zonas 3–5) | 2.1 | Crítico | Real | Crítico | ✅ | Cotas fijadas: la regla llega a una repisa intermedia; se baja al suelo por cajones abiertos del lado del robot. |
| E02 | El cartón no puede quedar como rampa al tirar de su base | 2.2 | Crítico | Parcial | Moderado | ✅ | El cartón es más largo que la altura de la mesa y sobresale por encima del tablero; la aguja lo atraviesa y se traba. |
| E03 | El arco de clip e hilo no tiene elasticidad | 2.3 | Crítico | Parcial | Moderado | ✅ | **Decidido por Roi:** cuerda de goma elástica del costurero. |
| E04 | La canica "detrás del clavo" ocupa el punto donde apoya la cuerda | 2.3 | Crítico | Malentendido | Menor | ✅ | Se mantiene detrás: la canica hace de culata y la cuerda empuja la canica. |
| E05 | Descripciones que no cumplen la escala ×15 (botones, dedal, 2 kg) | 2.4 | Moderado | Real | Moderado | ✅ | Tabla de escala única; textos y peso del botón recalculados. |
| E06 | El péndulo no explica cómo empieza a oscilar y la tabla de fallos inventa cajón y carrete | 2.5 | Moderado | Real | Moderado | ✅ | El pestillo retiene la plomada elevada a un lado; toda la oscilación cae sobre la bandeja; se eliminan cajón y carrete. |
| E07 | El joystick no puede mover al jugador y cambiar de munición a la vez | 3.1 | Crítico | Real | Crítico | 🧪 | Mapa de mandos completo: la munición cambia con un botón. |
| E08 | Riesgo de mareo sin teletransporte (rampa, regla, saltos) | 3.1 | Crítico | Parcial | Moderado | 🧪 | Opciones de confort (viñeta, giro por pasos, saltos asistidos) sin tocar la decisión de teletransporte tardío. |
| E09 | No se define qué pasa si te caes | 3.2 | Crítico | Real | Crítico | ✅ | Fundido y reaparición en el último punto seguro; lista de puntos seguros. |
| E10 | La aguja con hilo solo se usa una vez | 3.3 | Moderado | Malentendido | Menor | ✅ | Decisión consciente de Roi (entrada 18); se mantiene y se abarata su programación. |
| E11 | Se puede esquivar al robot sin detenerlo | 3.4 | Moderado | Real | Moderado | ✅ | El robot ocupa todo el ancho de un pasillo que es el único camino. |
| E12 | Es difícil inspeccionar un robot en movimiento | 3.4 | Moderado | Real | Menor | ✅ | La base de carga, quieta, repite la pegatina; la ficha queda fija al abrirse. |
| E13 | Si perforas la botella antes, nada te guía hacia el OFF | 3.4 | Moderado | Real | Menor | ✅ | Franja limpia en el suelo: el charco cae fuera del recorrido normal y se ve. |
| E14 | "Un solo salto" choca con "el enlace se mantiene para volver" | 3.5 | Moderado | Parcial | Menor | ✅ | Un solo par de portales; "Recoger canicas" desaparece tras el salto. |
| E15 | Orden de disparo, superficies válidas y cómo se entra al portal | 3.5 | Moderado | Real | Moderado | ✅ | Orden libre; una canica en la pata de la mesa y otra en la diana vertical; si las dos quedan abajo, no se enlazan. |
| E16 | La ficha del ovillo adelanta la zona 1 y permite atar la aguja antes de tiempo | 3.6 | Moderado | Real | Moderado | ✅ | Con la goma, el ovillo pasa a la zona 1; la aguja con hilo solo existe con el arco montado. |
| E17 | Se sigue diciendo "flecha" | 3.7 | Menor | Real | Menor | ✅ | Vocabulario único: "proyectil" (aguja o clavo). |
| E18 | Botella: aguja en un documento, "aguja (o clavo)" en otro | 4 | Crítico | Real | Menor | ✅ | Solo aguja. Gemini sobrevalora la gravedad. |
| E19 | Agujas: se desbloquean al empezar o al montar el arco | 4 | Moderado | Real | Menor | ✅ | Pasan al carcaj al agarrar el acerico; se disparan cuando hay arco. |
| E20 | Chicle: desbloqueo o material fijo | 4 | Moderado | Real | Menor | ✅ | Material fijo de la zona 6; no se desbloquea. |
| E21 | Ovillo, chicle y diana están en "Objetos que llevas" | 4 | Moderado | Real | Menor | ✅ | Pasan a "Objetos del escenario". |
| E22 | Duración 10–12 frente a estimación 10–14 | 4 | Moderado | Malentendido | Menor | ✅ | Objetivo y estimación son cosas distintas y ya estaban documentadas; se añade cuándo medir. |
| E23 | Diseño muy amplio sin prueba técnica previa en el visor | 5.1 | Crítico | Real | Crítico | 👤🧪 | Fase 0 de prueba técnica antes del mapa y construcción por capas. Roi confirma el modelo de visor. |
| E24 | No se define la interfaz React | 5.2 | Moderado | Parcial | Moderado | ✅ | Pantalla de inicio, opciones, menú de muñeca, pantalla final y panel de depuración. |
| E25 | Investigación guiada sin personalizar | 5.3 | Moderado | Real | Moderado | 👤 | Roi la reescribe con sus palabras. No es del flujo. |
| E26 | El clip figura como definitivo cuando Roi lo eligió como provisional | 4 | Menor | Real | Menor | ✅ | "Definitivo en diseño; se valida en el prototipo de la fase 0". |
| E27 | El objetivo 2 abarca zonas que no dan munición | 4 | Menor | Real | Menor | ✅ | Objetivo 2: "Conseguir los clavos y aprender a usarlos". |
| E28 | Idioma del entregable (enunciado en gallego) | 5.3 | Menor | No es error | Menor | 👤 | Roi pregunta al profesor. |
| E29 | El texto del enlace al enunciado en MEMORIA muestra la ruta antigua | 5.3 | Menor | Real | Menor | ✅ | Corregido en `MEMORIA.md`. |
| E30 | **No lo vio Gemini:** la zona 2 dice 2 hilos y la guía 3 | — | — | Real | Moderado | ✅ | Son 3 hilos (entrada 16). Pasar a 2 es el recorte n.º 2, aún no aplicado. |
| E31 | **No lo vio Gemini:** nada impide ir andando por el suelo desde el inicio hasta el robot o la mesa de trabajo | — | — | Real | Crítico | ✅ | El inicio es un rincón cerrado; todo suelo fuera del recorrido cuenta como caída. |

## Resumen

| Valoración | Nº |
|---|---|
| Real | 22 |
| Parcial | 5 (E02, E03, E08, E14, E24) |
| Malentendido | 3 (E04, E10, E22) |
| No es error | 1 (E28) |
| **Total** | **31** |

**Malentendidos de Gemini, en breve:**
- **E04:** Roi decidió que la canica va en la parte trasera del clavo. Gemini supone que entonces la cuerda no tiene dónde apoyar, pero la cuerda puede empujar la canica, que a su vez empuja el clavo.
- **E10:** la aguja con hilo de un solo uso no es un descuido. Roi lo decidió porque el ovillo no se transporta.
- **E22:** 10–12 min es el objetivo y 10–14 la estimación sin medir. Que no coincidan es un riesgo conocido, no una contradicción.
- **E02, E03 y E08 (parciales):** Gemini supone medidas o materiales que el diseño no fijaba (un cartón tan largo como la altura de la mesa, un clip sin ningún efecto muelle), o pide teletransporte cuando Roi ya decidió que llega al final.

**Lo que sigue pendiente de Roi:** E23 (confirmar el modelo de visor y hacer la fase 0), E25 (investigación con sus palabras) y E28 (idioma). Ninguno bloquea el mapa.


## Reauditoría de Codex · 27/11/2026

Los ✅ de la tabla anterior describen la valoración original de Claude. **No certifican la v2 actual.** El estado actualizado es el siguiente; el informe completo y los hallazgos nuevos están en [08_revision_codex.md](../4_revision_2_v3/08_revision_codex.md).

| ID | Estado actualizado | Motivo / cambio aplicado |
|---|---|---|
| E01 | Abierto: cotas insuficientes | La repisa resuelve el nivel de llegada, pero falta la huella escalonada, el cierre de 49→0 cm y evitar acceso por la bajada. |
| E02 | Parcial: cálculo corregido; anclaje pendiente | 43,59 cm hasta el canto y 6,41 cm sobrantes sobre el cartón; falta explicar cómo una aguja recta se traba en un asa. |
| E03 | Resuelto en texto; ajuste de goma pendiente | La goma cumple la decisión de Roi, pero 10 cm de longitud libre frente a 9 cm entre puntas no define pretensión. |
| E04 | Abierto de validación | Culata de canica mantenida; no está probada la unión con chicle, agarre y aceleración. “Malentendido” era demasiado concluyente. |
| E05 | Parcial; unidades corregidas | Conversión 33 cm=4,95 m; 150 g se expresa como fuerza equivalente ≈1,47 N; falta geometría y respuesta del botón. |
| E06 | Abierto, crítico | Estar encima de la bandeja no garantiza caer dentro al cortar con velocidad horizontal. |
| E07 | Propuesta corregida; prueba Quest | X solo alterna desbloqueados, no transforma proyectiles especiales ni actúa durante tensión. Faltan rayos/manos/modo zurdo. |
| E08 | Pendiente Roi + prueba Quest | 8 cm son 1,2 m percibidos; ayuda con parábola no garantiza confort. Se elimina la presunción de que un fundido temprano respeta la decisión de Roi. |
| E09 | Parcial; reglas corregidas | Excepción de 8 cm restringida a recorrido autorizado; puntos seguros requieren apoyo y requisitos. Falta dimensionar volúmenes. |
| E10 | Decisión respetada; anclaje pendiente | Uso único autorizado; línea animada económica. No resuelve por sí sola el enganche del asa. |
| E11 | Abierto, crítico | El pasillo no prueba bloqueo durante patrulla y el robot parado también lo tapa. |
| E12 | Resuelto documentalmente; prueba Quest | Base fija y ficha fija. Añadida distinción entre inspección y acción. |
| E13 | Corregido documentalmente | La ficha especifica recorrido normal frente a descontrolado; desaparece “nunca llega” absoluto. |
| E14 | Pendiente decisión de Roi | Un par reutilizable no equivale necesariamente a un solo salto. PS7 permite recuperación sin exigir viajes adicionales. |
| E15 | Parcial; reglas sincronizadas | Anclajes limitados a patas Z6 y diana, ambos niveles contemplados; recogida atómica y bloqueo durante fundido. Falta cota del acceso inferior. |
| E16 | Corregido documentalmente | Se puede inspeccionar sin poder combinar. Clip incompleto no acepta goma; ovillo exige arco y Z1. |
| E17 | Conforme | Sin flecha base. “No hay flechas” es una negación explícita, no un resto funcional. |
| E18 | Conforme | Solo aguja en botella; regla explícita de juego, no afirmación de física universal. |
| E19 | Conforme | Acerico activa agujas; arco permite dispararlas. |
| E20 | Conforme | Chicle fijo, no recompensa de cortar bandejita. |
| E21 | Conforme | Ovillo, chicle y diana están en escenario. |
| E22 | Parcial; medición corregida | Objetivo y estimación distintos; la capa 2 no mide 8 zonas ni el primer recorte, que es Z6. |
| E23 | Pendiente prueba, crítico de planificación | Modelo Quest 3 ya declarado por Roi; falta unidad/navegador reales. Un mínimo de Z0 debe incluir sesión XR y respuesta de selección. |
| E24 | Parcial; prioridades de entrada añadidas | React incluye interfaz, pero faltan gestos completos y reinicio/suspensión de sesión. |
| E25 | Pendiente Roi | Investigación con palabras propias. |
| E26 | Conforme con reserva | Clip fijado por cierre de Roi y mantenido; ejecución depende del prototipo. |
| E27 | Conforme | Objetivo 2 incluye aprender a usar clavos, Z2–4. |
| E28 | Pendiente Roi | Idioma de entrega. |
| E29 | Conforme | Enlace actual comprobado. |
| E30 | Conforme | Tres hilos; dos solo como segundo recorte. |
| E31 | Abierto, crítico | Rincones y zonas de caída sin dimensiones ni alcance de saltos no demuestran que no haya atajos. |

Las correcciones de este turno se aplican a 03–06; 00 y 02 conservan la propuesta auditada. Cuando 02 contradiga esta tabla o 08, la discrepancia está señalada para su reconciliación tras las decisiones de Roi.
