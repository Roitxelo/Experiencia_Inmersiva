# Análisis de la tercera ronda de revisión (Gemini H01–H07 · Codex Y01–Y12)

**Fecha:** 30/11/2026 · **Autor:** Claude · **Estado:** solo análisis. No se ha cambiado ningún archivo del diseño.

---

## 1. Respuesta corta a tu duda

**Las dos primeras rondas sirvieron; esta tercera ya rinde poco.**

- **Rondas 1 y 2:** encontraron errores que habrían roto el juego en las Quest 3:
  - escalones más altos que el salto;
  - atajos para saltarse zonas;
  - un robot que no tapaba el paso;
  - una plomada que podía caer fuera;
  - una fusión sin reglas.
- **Ronda 3:** de los 19 hallazgos,
  - 1 es falso;
  - 3 están duplicados;
  - 6 son detalles de programación que no deberían estar en el flujo;
  - 4 son limpieza de texto;
  - solo 3 tocan el juego (el robot, el hilo y la pata de la mesa). **Los tres nacen de reglas que añadí yo en la ronda anterior** para cerrar huecos en papel.

Ese es el síntoma que intuyes. Cada ronda cierra huecos añadiendo reglas, y cada regla nueva da a los revisores algo nuevo que criticar. **Tu juego no ha cambiado:**
- las mismas 8 zonas, los 4 objetivos y los mismos puzles en el mismo orden;
- los cambios de mecánica importantes son decisiones tuyas.

Lo que ha crecido es una capa de reglas de seguridad alrededor.

**Recomendación:** cierra esta ronda con 3 respuestas tuyas y una limpieza pequeña, congela la v3 y pasa a la fase 0 en las Quest 3. No pidas una cuarta revisión en papel. Lo que queda solo se puede comprobar jugando.

---

## 2. Qué ha cambiado desde tu diseño original (v1, `docs/3_diseno`)

| Cambio en la v3 | v1 decía | Origen |
|---|---|---|
| Arco = clip + **goma elástica** | Clip abierto + hilo del ovillo | **Tú** (propuesta mía por la elasticidad) |
| **Fusión a dos manos** (arco, aguja con hilo, clavo-canica) | Atar, pegar | **Tú** (idea tuya, opción A) |
| El portal **se apaga tras el salto** | El enlace se mantiene | **Tú** |
| Clavo-canica que falla: el **clavo se descarta** y hay que fusionar otra vez | La canica vuelve al cinto | **Tú** |
| El arco **se enfunda en la cadera** | Se cuelga en la cadera | **Tú** (concretado) |
| Botón para **cortar el hilo** si la aguja es irrecuperable | El hilo se recoge solo | **Tú** (que esté en el menú de muñeca es mío) |
| Nadie se cuela a Z6 con el robot activo | El robot bloquea el paso | **Tú** (aclaración) |
| Bajada al pasillo por una **pila de libros** y rincón cerrado con paredes de 9 cm | Bajar por los cajones | Yo, por las cotas de salto (ronda 1) |
| Robot parado más allá de la abertura y canica 1 despedida hacia ella | La canica rueda fuera | Yo (R01) |
| **Umbral invisible** en la abertura | — | **Yo** (R02) → origen de H01, Y01 y Y11 |
| **Superficies autorizadas** por progreso | — | Codex y yo (R05) |
| Anclaje solo en una **franja de veta** de 0,3–1,2 m | «Una superficie de madera cercana» | **Yo** (R12) → origen de H03 |
| La plomada **siempre cae** en la bandeja | Si cae fuera, baja otra | Yo (R15), aprobado por ti |
| Límite de 24 proyectiles en escena (la munición sigue siendo ilimitada) | — | Codex y yo (rendimiento) |
| Mandos concretos, rayo, interrupciones, transacciones | «Se fijará al probar en Quest 3» | Codex y yo (técnico) |

Conclusión: no hay ningún cambio de tus puzles que no hayas decidido tú. Las tres cosas discutibles de esta ronda son concreciones mías, y tienes derecho a deshacerlas.

---

## 3. Verificación de cada hallazgo

### 3.1 Tocan el juego. Necesitan tu respuesta (ver §5)

| ID | ¿Real? | Comprobación |
|---|---|---|
| **Y01** | **Real, sin efecto práctico** | El cálculo es correcto: con el robot en +2, un jugador pegado a la pared en x = 0 queda a 3,22 m del centro, más que 2,80. La frase «siempre tapa la abertura» es falsa. Pero la tabla 13 §7.1 ya prohíbe pisar el pasillo más allá de −4,8 antes de parar el robot, así que no se puede llegar. |
| **Y11** | **Real** | Hay **tres reglas** distintas para lo mismo: el choque con el robot, el umbral de la abertura y las superficies autorizadas. Fallan en momentos distintos y ninguna se ve. |
| **H01** | **Real** | Consecuencia de lo anterior. Un fundido sin que el robot reaccione parece un fallo del juego. |
| **H02** | **Real** | En Z1 nadie ha abierto todavía el menú de muñeca. El botón de cortar es decisión tuya; el sitio (el menú) lo elegí yo. |
| **H03** | **Real** | Disparar a la altura de los ojos (~1,65 m) es lo natural. Fallar la franja cuesta caro por tu regla (clavo descartado + chicle + fusión de 1 s). Además, la v1 permitía cualquier madera cercana: la franja es mía. |

### 3.2 Limpieza de texto. Se aplican sin preguntarte

| ID | ¿Real? | Qué hay que corregir |
|---|---|---|
| **H05 = Y02** | Real (duplicado) | En `fusion.md` §8.1 aún aparece «clip abierto» y el progreso en Zustand. En §8.3 el código llama a `setFusion(p)` y a `condicion(s)` sin pasar el clavo. Contradice la nota que hay justo debajo. |
| **Y03** | Real | La tabla de `14` §4 solo protege el clavo-canica **anclado**. Hay que proteger también el que va en vuelo o está en el suelo, y añadir el caso «soltado fuera de alcance», que `fusion.md` §5.2 sí recoge. |
| **Y10** | Real | `12` §3 aún dice que el robot patrulla «de A a B» (texto de la v2). En `11` §7, «vuelves a PS5» debe ser «último punto seguro conquistado (PS5)». |
| **R04 (Codex)** | Real | «Unos 16 m/s» es poco: el mínimo exacto es 16,07. Hay que escribir «≥ 16,1; se diseña con margen (~18)». |

### 3.3 Real, pero es una comprobación del mapa

| ID | Valoración |
|---|---|
| **Y06** | Bien visto: con 2,1 m libres sobre cada tapa, la cabeza puede chocar al saltar (1,8 + 1 m). No cambia ningún cajón. Se anota como regla del mapa: nada encima del recorrido del salto, o ≥ 2,9 m libres. |
| **H07** | Los escalones de 0,91 m al bajar son iguales a los cajones de la v1. Se prueba en la fase 0 con la viñeta. |
| **H04** | Útil y barato: una silueta en la cadera la primera vez que coges el arco. Es solo una pista, no cambia ninguna regla. |

### 3.4 Real, pero es programación (no va en el flujo)

**Y04, Y05, Y07, Y08, Y09, Y12:**
- temporizadores que se cancelan;
- identificadores de operación;
- animaciones que se reanudan;
- el sensor de ruedas del robot;
- detección de impactos rápidos;
- los hápticos.

Codex tiene razón en todos, pero son instrucciones para cuando se programe. Propongo sacarlos a un archivo aparte de **notas de implementación y casos de prueba**. Si siguen en el flujo, cada revisión los volverá a señalar.

### 3.5 Falso

**H06:** Gemini no recibió `12_guia_objetos_v3.md` porque no se subió. El archivo existe y Codex sí lo revisó.

---

## 4. Lista de cambios propuestos (cuando tú lo digas)

1. Aplicar tus respuestas a P1–P3 en `11`, `12`, `13` y `14`.
2. Limpiar `fusion.md` §8.1 y §8.3 (H05/Y02).
3. Sincronizar la tabla de recuperación de `14` con `fusion.md` (Y03).
4. Corregir «de A a B» en `12` y «vuelves a PS5» en `11` (Y10).
5. Cambiar «unos 16 m/s» por «≥ 16,1 m/s, diseño con ~18» (R04).
6. Añadir la regla de altura libre sobre los saltos en `13` §3 (Y06).
7. Añadir la silueta de enfundado en la cadera (H04).
8. Crear `20_notas_implementacion_fase0.md` con Y04, Y05, Y07, Y08, Y09, Y12, H07 y los casos de prueba de Codex.
9. Si das la v3 por cerrada: promoverla a `docs/3_diseno` y mover la v1 a `docs/4_historico`.

---

## 5. Preguntas que debes resolver (agrupan las 2 de Gemini y las 2 de Codex)

**P1 · Robot y abertura (Codex 1 y 2, Gemini H01).** ¿Cómo fallas si bajas al pasillo antes de parar el robot?
- **a) (recomendada)** Una sola regla visible. La **franja limpia** (el suelo sin polvo por donde pasa el robot) es zona prohibida mientras el robot funcione. Si la pisas, el robot gira, pita en rojo y se abalanza (~0,4 s), y vuelves a lo alto de la cajonera. Sirve para los dos modos y se quitan el umbral invisible y la frase falsa. Es lo más parecido a tu v1: «si el robot te alcanza, vuelves arriba».
- b) Solo el choque con el robot, más el umbral de la abertura en los dos modos.
- c) Agrandar o mover el robot para que tape la abertura físicamente.

**P2 · Aguja con hilo perdida (Gemini 1).** Tu decisión es que un botón corte el hilo. ¿Dónde está ese botón?
- **a) (recomendada)** En el **propio ovillo**: si la aguja está fuera de alcance, el ovillo brilla y, al apuntarlo y pulsar el gatillo, sale «Cortar hilo». Se mantiene también en el menú de muñeca.
- b) Solo en el menú de muñeca, con un aviso en el ovillo.
- c) Volver a la v1: el hilo se recoge solo hasta el ovillo a los 2 s, sin botón.

**P3 · Franja de la pata en Z6 (Gemini 2).**
- **a) (recomendada)** Vale **toda la pata hasta ~1,8 m**. El disco del portal aparece siempre en el suelo, debajo del impacto, y la pata se resalta al apuntar con un clavo-canica.
- b) Volver a la v1: cualquier madera de Z6 (patas y zócalo), con el disco proyectado al suelo.
- c) Mantener la franja de 0,3–1,2 m.

**P4 · ¿Cerramos las revisiones en papel?**
- **a) (recomendada)** Sí. Tras aplicar P1–P3 y la limpieza, la v3 queda congelada, se promueve a `3_diseno` y lo siguiente es la fase 0 y un mapa en gris en las Quest 3.
- b) Una ronda más, solo de Codex, para comprobar los cambios.
