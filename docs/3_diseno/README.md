# 3 · Diseño vigente (versión 3)

**Congelada el 30/11/2026.** Es la única fuente de verdad para programar, generar el mapa y los objetos, y presentar el trabajo. Todo lo anterior (versión 1, versión 2 y las tres rondas de revisión de Gemini y Codex) está en [`4_historico`](../4_historico/README.md).

## Documentos

| # | Documento | Qué contiene | Úsalo para |
|---|---|---|---|
| 01 | [Flujo del juego](01_flujo.md) | Premisa, reglas, mapa lógico, recorrido zona a zona (Z0–Z7), desbloqueos, qué pasa si fallas, ritmo y requisitos del enunciado | Entender el juego entero; guion y presentación |
| 02 | [Guía de objetos](02_objetos.md) | Ficha de cada objeto: qué es, cómo se usa, con qué se combina y qué pasa si fallas | Modelos 3D, fichas de inspección y textos |
| 03 | [Cotas y mapa](03_cotas_y_mapa.md) | Escala ×15, física del salto, alturas, planta, pasillo del robot, péndulo, superficies y puntos seguros | Construir el mapa (gris y medido) |
| 04 | [Controles e interfaz](04_controles_e_interfaz.md) | Mandos de Quest 3, confort, caídas, recuperación de recursos, interrupciones, rendimiento e interfaz React | Programar la interacción y la interfaz |
| 05 | [Fusión](05_fusion.md) | Mecánica de fusión a dos manos: referencias, decisión de Roi, reglas y esquema en React Three Fiber | Programar la fusión |
| 06 | [Decisiones](06_decisiones.md) | Registro cronológico de las decisiones de Roi | Memoria del trabajo y justificar el diseño |
| 07 | [Implementación y fase 0](07_implementacion_fase0.md) | Reglas técnicas, pruebas en las Quest 3 y casos de prueba | Antes de programar y en la fase 0 |

## Qué leer según la tarea

- **Programar:** 01 → 04 → 05 → 07, con 03 a mano para las medidas.
- **Generar el mapa:** 03 (manda en las cifras) → 01 (zonas) → 02 (objetos de cada zona).
- **Modelar objetos:** 02 → 03 (tamaños reales).
- **Presentar y escribir la memoria:** 01 → 06 → [`MEMORIA.md`](../../MEMORIA.md) y el [histórico](../4_historico/README.md) para contar el proceso.

## Reglas

- Si dos documentos no coinciden en una cifra, **manda 03**. En una regla de juego, **manda 01**.
- Estos documentos no se reescriben sin una decisión de Roi. Lo que cambie tras la fase 0 se anota en 06 y en `MEMORIA.md`.
