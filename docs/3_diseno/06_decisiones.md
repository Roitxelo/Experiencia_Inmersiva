# Registro de decisiones de Roi

**Documentos del diseño:** [flujo](01_flujo.md) · [objetos](02_objetos.md) · [cotas y mapa](03_cotas_y_mapa.md) · [controles e interfaz](04_controles_e_interfaz.md) · [fusión](05_fusion.md) · [decisiones](06_decisiones.md) · [implementación y fase 0](07_implementacion_fase0.md) · [índice](README.md)

Todas las decisiones de diseño que ha tomado Roi, en orden cronológico, con la entrada de [`MEMORIA.md`](../../MEMORIA.md) donde se registraron.
- **Vigente** = se mantiene en la versión 3.
- **Sustituida** = una decisión posterior de Roi la cambió.

Las concreciones de detalle que añadieron Claude o Codex para cumplir estas decisiones (cotas, reglas de recuperación, estados) están en los documentos del diseño. Su origen se explica en el [análisis de la ronda 3](../4_historico/5_revision_3_cierre/19_analisis_ronda3.md), §2.

Las decisiones de organización del trabajo (código en `app/`, producción en `docs/5_produccion/`, código en castellano, agentes dentro del repositorio) están en `AGENTS.md` y en la entrada 31 de `MEMORIA.md`.

## 1. Concepto (26/11/2026)

| # | Decisión | Estado | MEMORIA |
|---|---|---|---|
| 1 | Taller de inventor. Zonas interactuables encadenadas tipo puzle, usando objetos de la sala a favor del jugador | Vigente | 5 |
| 2 | Objetivo: volver a la máquina que revierte el tamaño. La historia de fondo no es prioritaria | Vigente | 5 |
| 3 | Un obstáculo que mantenga alerta y se pueda **apagar**, no derrotar. Se descarta el gato | Vigente (robot aspirador) | 5, 9 |
| 4 | Una única herramienta lanzadora, el **arco**. **La munición es la que da el juego** | Vigente | 5 |
| 5 | Objetos con fichas de texto que explican cómo usarlos y combinarlos | Vigente | 5 |
| 6 | Duración orientativa de 10–12 minutos | Vigente | 5 |
| 7 | Commits solo a nombre de Roitxelo | Vigente | 5 |
| 8 | Cuatro objetivos: montar el arco, conseguir una segunda munición, detener el robot y llegar a la máquina | Vigente | 7 |
| 9 | Una pareja de canicas conectadas permite un salto espacial. Ver a través del portal no es necesario | Vigente | 8 |
| 10 | Agujas como primera munición. Clavos como segunda, al cortar los hilos de una bolsa que cae y deja un alijo infinito | Vigente | 9 |
| 11 | Robot en línea: un clavo pulsa un falso apagado que lo descontrola, y se para al pisar el líquido de una botella perforada | Vigente | 9 |

## 2. Recorrido (26–27/11/2026)

| # | Decisión | Estado | MEMORIA |
|---|---|---|---|
| 12 | Final con **péndulo** sobre un botón grande, sin que el objeto pueda caer donde no es | Vigente | 12 |
| 13 | Se elimina el láser | Vigente | 12 |
| 14 | Las canicas se disparan con el arco de una forma lógica | Vigente (clavo-canica) | 12 |
| 15 | **Munición ilimitada** en un carcaj; arco y canicas en el cinto | Vigente | 12 |
| 16 | **Un solo salto** con las canicas | Vigente | 12 |
| 17 | Una **regla que cae y forma un puente**; subir saltando por **peldaños** que no sean proyectiles | Vigente (regla-puente y cajones) | 13 |
| 18 | Se descarta la flecha con dedal: cada canica se pega con **chicle** detrás de un clavo | Vigente | 15 |
| 19 | Tres disparos de clavo para abrir la cajonera | Vigente | 15 |
| 20 | Reglas de las mecánicas: aguja = cortar, clavo = pulsar, canica + clavo = teletransporte. Repartirlas para que no se repitan | Vigente | 15 |
| 21 | Inicio con **utensilios de costura**; la **aguja con hilo** sirve para **tirar** del cartón y formar la rampa | Vigente | 17 |
| 22 | La aguja con hilo solo se usa al principio (el ovillo no se transporta). La canica 2 se baja cortando su hilo | Vigente | 18 |
| 23 | Vara del arco: aguja de tejer, después brida, después **clip** que se abre con las dos manos | Sustituida por la 25 y la 27 | 18–20 |
| 24 | Se cierra el flujo de la versión 1 | Sustituida por la versión 3 | 21 |

## 3. Correcciones y versión 3 (27–30/11/2026)

| # | Decisión | Estado | MEMORIA |
|---|---|---|---|
| 25 | La cuerda del arco es una **goma elástica** del costurero. El ovillo pasa a la zona 1 | Vigente | 22 |
| 26 | El portal de canicas **se apaga al llegar arriba**. Las caídas desde la mesa de trabajo devuelven a PS7 | Vigente | 25 |
| 27 | **Fusión a dos manos (opción A):** un objeto en cada mano, juntar y mantener. Arco = clip + goma (3 s). Clavo-canica = tocar el chicle y fusionar (2 s la primera vez, 1 s después). Aguja con hilo como fusión (2 s) | Vigente | 26 |
| 28 | Se puede lanzar a mano, pero **lo lanzado nunca resuelve un puzle** | Vigente | 26 |
| 29 | Clavo-canica que falla, se lanza o se recoge: **el clavo se descarta** y vuelve la canica suelta, que hay que fusionar de nuevo | Vigente | 27, 29 |
| 30 | Aguja con hilo: si queda cerca, se recoge; si es irrecuperable, **un botón corta el hilo** y deja un cabo nuevo | Vigente (ver la 34) | 27, 29 |
| 31 | **Asentamiento final controlado** de la plomada sobre el botón | Vigente | 27, 29 |
| 32 | **Nadie puede colarse** a la mesa de trabajo con el robot en marcha | Vigente (ver la 33) | 27, 29 |
| 33 | Una sola regla visible: **pisar la franja limpia del robot en marcha** hace que se gire, pite y se abalance, y se vuelve a lo alto de la cajonera | Vigente | 30 |
| 34 | "Cortar hilo" también **apuntando al ovillo**, que brilla cuando la aguja está perdida | Vigente | 30 |
| 35 | El clavo-canica se ancla en **toda la pata hasta ~1,8 m** percibidos | Vigente | 30 |
| 36 | El arco solo se enfunda **al soltarlo cerca de la cadera** | Vigente | 29 |
| 37 | Se paran las revisiones en papel. La versión 3 queda congelada y se ordena la documentación antes de la fase 0 | Vigente | 30 |

## 4. Pendiente de Roi (fuera del diseño)

- Fase 0 en las Quest 3 ([lista](07_implementacion_fase0.md)).
- Respuestas de la investigación guiada con tus palabras.
- Idioma de la entrega.
