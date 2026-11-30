# AGENTS.md · Experiencia inmersiva

Instrucciones para cualquier agente (Codex, Claude Code u otro) que trabaje en este repositorio. Léelas enteras antes de empezar. Son cortas a propósito: el detalle está en `docs/3_diseno/`.

## 1. El proyecto

- Reto de clase: experiencia VR en el navegador de las **Meta Quest 3**, con **WebXR + React Three Fiber + `@react-three/xr`**. Plazo: enero de 2027.
- Entregas del enunciado: experiencia accesible desde el visor, código fuente, descripción de las interacciones y demostración en el visor.
- El juego: despiertas diminuto (12 cm) en el taller de un inventor; con un arco de clip y goma y munición que cambia (agujas, clavos, clavo-canica) llegas a la máquina que te devuelve tu tamaño. 8 zonas (Z0–Z7), 4 objetivos, 10–12 min.
- **Roi dirige y decide.** Los agentes proponen y ejecutan lo que Roi pide.

## 2. Qué leer

| Documento | Para qué |
|---|---|
| [`docs/3_diseno/README.md`](docs/3_diseno/README.md) | **Única fuente de verdad** (versión 3, congelada el 30/11/2026). Su apartado "Qué leer según la tarea" dice qué documentos necesitas |
| `docs/3_diseno/03_cotas_y_mapa.md` | Manda en **cifras** si dos documentos no coinciden |
| `docs/3_diseno/01_flujo.md` | Manda en **reglas de juego** |
| `docs/3_diseno/06_decisiones.md` | Las 37 decisiones de Roi |
| `docs/3_diseno/07_implementacion_fase0.md` | Reglas técnicas y pruebas en el visor |
| `MEMORIA.md` | Registro del trabajo. Para ponerte al día basta con la **última entrada** |
| `docs/4_historico/` | Los códigos entre paréntesis del diseño (C05, R03, Y06…) son trazabilidad: no hace falta abrir el histórico para trabajar. **No es vigente. No lo leas** salvo para explicar de dónde viene algo (memoria, presentación). Nunca saques de ahí una regla |

## 3. Reglas de diseño (las más importantes)

1. **No inventes.** Nada de mecánicas, objetos, reglas, zonas, controles, ayudas ni "mejoras" que no estén en `docs/3_diseno/`. Tampoco reglas nuevas para cerrar huecos: en este proyecto cada regla añadida por un agente generó problemas nuevos (MEMORIA 16 y 30).
2. **Si el diseño no cubre un caso o no funciona en el visor:** para, explica el problema y da a Roi 2–3 opciones con una recomendada. Mientras tanto, haz solo lo que el documento sí dice.
3. **Las decisiones de `06_decisiones.md` no se reabren** salvo que Roi lo pida.
4. **Concreciones técnicas:** puedes decidir lo que no cambia lo que vive el jugador (nombres, estructura del código, cómo se implementa algo) y ajustar con lo medido en la fase 0 los valores que se prueban en `07_implementacion_fase0.md` §2. Dilo siempre como "concreción de <agente>", separado de las decisiones de Roi.
5. **Se acabaron las revisiones en papel** (decisión 37). No escribas informes de coherencia ni auditorías del diseño salvo que Roi lo pida. Lo que quede se comprueba en las Quest 3.
6. `docs/3_diseno/` solo cambia con una decisión de Roi. Cuando cambie: nueva fila en `06_decisiones.md` y entrada en `MEMORIA.md`.

## 4. Frentes de trabajo

Cada tarea pertenece a un frente. Trabaja solo en los archivos de tu frente; si necesitas tocar los de otro, avisa a Roi.

| Frente | Lee | Escribe en |
|---|---|---|
| **Programación** (fase 0, interacción, puzles, interfaz) | 01 → 04 → 05 → 07, con 03 a mano | Carpeta de la aplicación (`app/`) |
| **Mapa** (taller en gris y medido, colisionadores, superficies, puntos seguros) | 03 → 01 → 02 | `app/`, en la parte del mapa |
| **Objetos 3D** (lista de modelos, fuentes y licencias, modelado) | 02 → 03 §2 | `docs/5_produccion/` y los recursos de `app/` |
| **Documentación y presentación** | 01 → 06 → `MEMORIA.md` (y el histórico, solo para contar el proceso) | `docs/` y `README.md` |

Cuando exista `app/`, tendrá su propio `AGENTS.md` con los comandos (arrancar, HTTPS al visor, emulador) y la estructura del código.

## 5. Orden de trabajo

1. **Fase 0** (programación): esqueleto de la app, acceso por HTTPS desde las Quest 3, escena con al menos 3 objetos seleccionables (mínimo del enunciado) y bancos de prueba de `07` §2. Roi mide en el visor.
2. **Mapa en gris medido** según `03` (§8), con los resultados de la fase 0.
3. **Zonas jugables en orden, Z0 → Z7**, una por tarea, con los casos de prueba de `07` §3.
4. **Objetos 3D:** la lista de modelos puede hacerse ya, en paralelo. Los modelos sustituyen al gris cuando la zona funciona.
5. **Pruebas y duración** (`01` §8; recortes solo en el orden aprobado por Roi).
6. **Entrega:** descripción de las interacciones, tabla de pruebas del enunciado, memoria y demostración.

Pendiente solo de Roi (un agente no lo hace por él): investigación guiada con sus palabras e idioma de la entrega.

## 6. Git

- El repositorio es **esta carpeta** (`Experiencia_Inmersiva/`). La carpeta que la contiene tiene otro Git vacío: no lo uses. No añadas el `.zip`.
- Commits pequeños, en castellano, con el verbo en presente ("Aplica…", "Reorganiza…").
- **Solo a nombre de Roitxelo, sin coautores ni líneas `Co-Authored-By`** (decisión 7).
- Añade solo tus archivos (`git add <rutas>`), nunca `git add -A` ni `git add .`: puede haber otro agente trabajando a la vez.
- Para mover archivos, `git mv`.
- **No hagas push** salvo que Roi lo pida.

## 7. MEMORIA.md

- Una entrada por tarea terminada, **al final**, con el número siguiente al último y su fila en el índice. Vuelve a leer el final del archivo justo antes de escribir.
- Formato: `## Entrada N · dd/mm/aaaa · Tarea`, y después **Participan**, **Trabajo realizado**, **Decisiones de Roi** (literales, si las hay), **Concreciones de <agente>** y **Pendiente**.
- No reescribas entradas anteriores.

## 8. Estilo

- Todo en castellano, con frases cortas y claras.
- Código: nombres y comentarios en castellano, como el esquema de `05` §8.
- Reglas técnicas obligatorias: `07` §1 (estado en refs y `useFrame`, Zustand solo para eventos discretos, operaciones con identificador, mecanismos como máquinas de estados, impactos por barrido).

## 9. Al terminar una tarea

Responde a Roi con:
1. Qué has hecho y dónde.
2. Qué tiene que probar en el visor, si algo.
3. Qué concreciones has añadido tú.
4. Qué necesita una decisión suya, con opciones y una recomendada.
