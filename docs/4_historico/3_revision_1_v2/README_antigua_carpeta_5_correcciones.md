# 5 · Correcciones del informe de Gemini

Carpeta de trabajo para corregir los errores del [informe de coherencia de Gemini](00_informe_gemini.md) y llegar a una versión final del flujo **antes de dibujar el mapa**.

**No sustituye todavía a `docs/3_diseno/`.** La versión vigente en esta carpeta es la **v3** (archivos 10–14). Cuando Roi la cierre, el flujo y la guía corregidos pasarán a `docs/3_diseno/`, y los anteriores a `docs/4_historico/`.

## Estado

| Fecha | Quién | Qué |
|---|---|---|
| 27/11/2026 | Gemini | Informe con 24 hallazgos |
| 27/11/2026 | Claude | Valoración (real, parcial o malentendido), soluciones y versión 2 |
| 27/11/2026 | Roi | Decide la cuerda de goma elástica (E03) |
| 27/11/2026 | Codex | Revisión E01–E31 y 18 hallazgos nuevos; correcciones evidentes aplicadas; [informe 08](../4_revision_2_v3/08_revision_codex.md) |
| 27/11/2026 | Gemini | Segunda auditoría de la v2 (G01–G13), [informe 09](../4_revision_2_v3/09_segunda_auditor_a_de_coherencia_flujo_v2.md) |
| 27/11/2026 | Claude | Une 08 y 09 en C01–C23 y redacta la **v3** (10–14); la v2 se conserva |
| 30/11/2026 | Roi | El portal de canicas se apaga tras el salto (C07) |
| 30/11/2026 | Roi | Cierra las 5 decisiones de [`fusion.md`](../../3_diseno/05_fusion.md): fusión a dos manos para el arco (3 s), la aguja con hilo (2 s) y el clavo-canica (2 s y luego 1 s), y lanzar a mano sin resolver puzles. Claude las aplica en 10–12 y 14 |
| 30/11/2026 | Gemini · Codex | Revisión de la v3: G01–G10 (por chat) y [X01–X19](../4_revision_2_v3/15_informe_codex_v3.md); [respuestas de Roi](../4_revision_2_v3/16_decisiones_roi_revision_v3.md) |
| 30/11/2026 | Claude | Une las dos revisiones en R01–R21 ([17](../4_revision_2_v3/17_revision_v3_unificada.md)) y las aplica en 11–14 y `fusion.md` |
| — | Roi | Fase 0 y cierre de la v3 |

**Estado tras Codex:** hay problemas abiertos de geometría, progresión y controles; consultar la reauditoría de 01 y el informe 08. La v2 no está certificada como libre de errores.

**Resumen original de Claude:** 31 puntos (29 de Gemini, separados, y 2 nuevos). 26 resueltos en la v2 y 5 pendientes de Roi o de la prueba en el visor (E07 y E08 se validan en la fase 0; E23, E25 y E28 son tareas de Roi).

## Archivos (por orden de lectura)

| # | Archivo | Para qué |
|---|---|---|
| 00 | [informe_gemini.md](00_informe_gemini.md) | Informe original de Gemini (sin cambios) |
| 01 | [lista_errores.md](01_lista_errores.md) | **Lista maestra:** cada error con valoración, gravedad, estado y solución en una línea |
| 02 | [soluciones_por_pasos.md](02_soluciones_por_pasos.md) | Solución detallada de cada error |
| 03 | [cotas_y_mapa.md](03_cotas_y_mapa.md) | Escala, alturas, planta, reglas de conexión y puntos seguros: la base del mapa |
| 04 | [controles_confort_interfaz.md](04_controles_confort_interfaz.md) | Mandos de Quest 3, confort, caídas e interfaz React |
| 05 | [flujo_corregido.md](05_flujo_corregido.md) | **Flujo v2** sin los errores |
| 06 | [guia_objetos_corregida.md](06_guia_objetos_corregida.md) | **Guía de objetos v2** |
| 07 | [prompt_para_codex.md](07_prompt_para_codex.md) | Encargo para que Codex revise y lleve la v2 a la versión final |
| 08 | [revision_codex.md](../4_revision_2_v3/08_revision_codex.md) | Reauditoría, correcciones aplicadas y preguntas para Roi |
| 09 | [segunda_auditoría_gemini](../4_revision_2_v3/09_segunda_auditor_a_de_coherencia_flujo_v2.md) | Segunda auditoría de Gemini sobre la v2 |
| 10 | [lista_unificada_v3.md](../4_revision_2_v3/10_lista_unificada_v3.md) | **Lista C01–C23**: 08 y 09 unidos, con valoración, estado y solución |
| 11 | [flujo_v3.md](../../3_diseno/01_flujo.md) | **Flujo v3** |
| 12 | [guia_objetos_v3.md](../../3_diseno/02_objetos.md) | **Guía de objetos v3** |
| 13 | [cotas_y_mapa_v3.md](../../3_diseno/03_cotas_y_mapa.md) | Convenciones, salto, cotas, límites contra atajos, planta, péndulo y puntos seguros |
| 14 | [controles_confort_interfaz_v3.md](../../3_diseno/04_controles_e_interfaz.md) | Mandos, confort, rendimiento, interfaz React y reinicio |
| 15 | [informe_codex_v3.md](../4_revision_2_v3/15_informe_codex_v3.md) | Revisión de Codex de la v3 (X01–X19) |
| 16 | [decisiones_roi_revision_v3.md](../4_revision_2_v3/16_decisiones_roi_revision_v3.md) | Respuestas de Roi a esa revisión |
| 17 | [revision_v3_unificada.md](../4_revision_2_v3/17_revision_v3_unificada.md) | **Revisión R01–R21**: Gemini y Codex unidos, con las decisiones de Roi aplicadas |

## Cómo se trabaja aquí

1. Cada cambio se apunta en [10_lista_unificada_v3.md](../4_revision_2_v3/10_lista_unificada_v3.md): se cambia el estado y se añade una nota.
2. Si un cambio toca una decisión de Roi, se le pregunta antes.
3. El flujo (11) y la guía (12) se mantienen coherentes entre sí y con las cotas (13) y los controles (14).
4. Cada paso se registra en `MEMORIA.md`.


## Informe de Codex sobre la v3 y respuestas de Roi

- [15 · Informe de Codex](../4_revision_2_v3/15_informe_codex_v3.md): texto del informe enviado por chat, conservado sin reescribir.
- [16 · Respuestas de Roi](../4_revision_2_v3/16_decisiones_roi_revision_v3.md): respuestas literales y correspondencia con las preguntas. Su aplicación a los documentos de diseño se revirtió a petición de Roi; ver entrada 28 de `MEMORIA.md`.
