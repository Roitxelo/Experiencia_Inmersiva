# 4 · Histórico del diseño

Todo lo que llevó al [diseño vigente](../3_diseno/README.md), en orden. Se conserva para documentar el proceso; **nada de esta carpeta es vigente**. El detalle de cada paso está en [`MEMORIA.md`](../../MEMORIA.md). Los archivos se movieron con `git mv`, así que su historial de Git se conserva.

## 1 · Concepto y flujos provisionales (26–27/11/2026) · [`1_concepto/`](1_concepto/)

| Orden | Documento | Autor | MEMORIA |
|---|---|---|---|
| 1 | [analisis_concepto_y_viabilidad.md](1_concepto/analisis_concepto_y_viabilidad.md) | Codex | 3 |
| 2 | [debate_concepto_opinion_claude.md](1_concepto/debate_concepto_opinion_claude.md) | Claude | 4 |
| 3 | [propuesta_comun_concepto.md](1_concepto/propuesta_comun_concepto.md) | Roi + Claude | 5 |
| 4 | [debate_concepto_opinion_codex.md](1_concepto/debate_concepto_opinion_codex.md) | Codex | 6 |
| 5 | [estructura_aprobada.md](1_concepto/estructura_aprobada.md) | Roi + Codex | 7–8 |
| 6 | [cierre_fase_1_para_roi_y_claude.md](1_concepto/cierre_fase_1_para_roi_y_claude.md) | Codex | 8 |
| 7 | [respuesta_roi_y_revision_codex_fase_1.md](1_concepto/respuesta_roi_y_revision_codex_fase_1.md) | Roi + Codex | 9–10 |
| 8 | [prompt_para_claude_cierre_fase_1.md](1_concepto/prompt_para_claude_cierre_fase_1.md) | Codex | 10 |
| 9 | [recorrido_propuesto_claude.md](1_concepto/recorrido_propuesto_claude.md) | Claude | 11–12 |
| 10 | [flujo_provisional_final.md](1_concepto/flujo_provisional_final.md) | Claude | 13 |
| 11 | [revision_codex_flujo_2026-11-27.md](1_concepto/revision_codex_flujo_2026-11-27.md) | Codex | 14 |
| 12 | [flujo_provisional_codex.md](1_concepto/flujo_provisional_codex.md) | Codex | 15–16 |
| 13 | [flujo_definitivo_provisional.md](1_concepto/flujo_definitivo_provisional.md) | Claude | 17–20 |

## 2 · Diseño versión 1 (27/11/2026) · [`2_diseno_v1/`](2_diseno_v1/)

El primer flujo cerrado por Roi (MEMORIA 21): [flujo](2_diseno_v1/flujo_definitivo.md) y [guía de objetos](2_diseno_v1/guia_objetos.md).

## 3 · Primera revisión y versión 2 (27/11/2026) · [`3_revision_1_v2/`](3_revision_1_v2/)

Gemini revisa la v1. Claude valora el informe y redacta la v2 (MEMORIA 22).

| # | Documento | Qué es |
|---|---|---|
| 00 | [informe_gemini](3_revision_1_v2/00_informe_gemini.md) | Informe de coherencia de Gemini sobre la v1 |
| 01 | [lista_errores](3_revision_1_v2/01_lista_errores.md) | E01–E31 con valoración y solución |
| 02 | [soluciones_por_pasos](3_revision_1_v2/02_soluciones_por_pasos.md) | Solución detallada de cada error |
| 03–06 | [cotas](3_revision_1_v2/03_cotas_y_mapa.md) · [controles](3_revision_1_v2/04_controles_confort_interfaz.md) · [flujo](3_revision_1_v2/05_flujo_corregido.md) · [guía](3_revision_1_v2/06_guia_objetos_corregida.md) | Versión 2 |
| 07 | [prompt_para_codex](3_revision_1_v2/07_prompt_para_codex.md) | Encargo de revisión a Codex |
| — | [README de la antigua carpeta 5_correcciones](3_revision_1_v2/README_antigua_carpeta_5_correcciones.md) | Índice de trabajo de las rondas 1 y 2, tal como estaba |

## 4 · Segunda revisión y versión 3 (27–30/11/2026) · [`4_revision_2_v3/`](4_revision_2_v3/)

Codex y Gemini revisan la v2; Claude redacta la v3; Gemini y Codex revisan la v3; Roi decide (MEMORIA 23–29).

| # | Documento | Qué es |
|---|---|---|
| 08 | [revision_codex](4_revision_2_v3/08_revision_codex.md) | Codex sobre la v2 (N01–N18) |
| 09 | [segunda_auditoría_gemini](4_revision_2_v3/09_segunda_auditor_a_de_coherencia_flujo_v2.md) | Gemini sobre la v2 (G01–G13) |
| 10 | [lista_unificada_v3](4_revision_2_v3/10_lista_unificada_v3.md) | C01–C23: las dos revisiones unidas |
| 15 | [informe_codex_v3](4_revision_2_v3/15_informe_codex_v3.md) | Codex sobre la v3 (X01–X19) |
| 15b | [informe_gemini_v3](4_revision_2_v3/15b_informe_gemini_v3.md) | Gemini sobre la v3 (G01–G10) |
| 16 | [decisiones_roi_revision_v3](4_revision_2_v3/16_decisiones_roi_revision_v3.md) | Respuestas de Roi |
| 17 | [revision_v3_unificada](4_revision_2_v3/17_revision_v3_unificada.md) | R01–R21 aplicados |

Los archivos 11–14 (flujo, guía, cotas y controles de la v3) son hoy los documentos 01–04 de [`3_diseno`](../3_diseno/README.md); su historial está en Git.

## 5 · Tercera revisión y cierre (30/11/2026) · [`5_revision_3_cierre/`](5_revision_3_cierre/)

Última ronda. Roi decide parar las revisiones en papel y congelar la v3 (MEMORIA 30).

| # | Documento | Qué es |
|---|---|---|
| 18 | [informe_codex_v3_r2](5_revision_3_cierre/18_informe_codex_v3_r2.md) | Codex (Y01–Y12) |
| 19 | [analisis_ronda3](5_revision_3_cierre/19_analisis_ronda3.md) | Análisis de Claude: qué aportan las revisiones y origen de cada cambio respecto a la v1 |
| 20 | [informe_gemini_v3_r2](5_revision_3_cierre/20_informe_gemini_v3_r2.md) | Gemini (H01–H07) |
| 21 | [auditoria_cierre_y_propuesta_produccion_codex](5_revision_3_cierre/21_auditoria_cierre_y_propuesta_produccion_codex.md) | Auditoría de estado de la Parte 1 y propuesta de organización de la producción, sin cambios de diseño |
