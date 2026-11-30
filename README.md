# Experiencia inmersiva

Proyecto de clase para crear una pequeña experiencia de realidad virtual accesible desde el navegador de unas **Meta Quest 3**, con **WebXR + React** (React Three Fiber y `@react-three/xr`).

El objetivo mínimo del reto es mostrar una escena 3D con al menos tres objetos, entrar en modo inmersivo, seleccionar o activar un objeto y mostrar una respuesta visual.

## La experiencia

Despiertas diminuto en el taller de un inventor. Con un arco hecho de un clip y una goma elástica, y una munición que va cambiando (agujas y clavos), usas los objetos del taller a tu favor para detener a un robot aspirador, enlazar dos canicas que te teletransportan y activar la máquina que te devuelve tu tamaño. Duración objetivo: 10–12 minutos.

## Estado

- **Diseño: versión 3, congelada el 30/11/2026**, tras tres rondas de revisión de Gemini y Codex. Está en [`docs/3_diseno/`](docs/3_diseno/README.md).
- **Aplicación mínima:** escena WebXR con tres objetos probada por Roi en las Quest 3. [Acceso HTTPS y evidencia](docs/5_produccion/alojamiento_https.md).
- **Enlace público:** [abrir la aplicación](https://roitxelo.github.io/Experiencia_Inmersiva/).
- **Siguiente fase:** bancos de prueba de la fase 0, mapa con medidas, lista de modelos 3D y guion técnico.

## Índice

| Qué | Dónde |
|---|---|
| Enunciado del reto | [`docs/1_enunciado/`](docs/1_enunciado/) |
| Investigación guiada (Reto 5) | [`docs/2_investigacion/reto5_investigacion_guiada.md`](docs/2_investigacion/reto5_investigacion_guiada.md) |
| **Diseño vigente (índice)** | [`docs/3_diseno/README.md`](docs/3_diseno/README.md) |
| Flujo del juego | [`docs/3_diseno/01_flujo.md`](docs/3_diseno/01_flujo.md) |
| Guía de objetos | [`docs/3_diseno/02_objetos.md`](docs/3_diseno/02_objetos.md) |
| Cotas y mapa | [`docs/3_diseno/03_cotas_y_mapa.md`](docs/3_diseno/03_cotas_y_mapa.md) |
| Controles e interfaz | [`docs/3_diseno/04_controles_e_interfaz.md`](docs/3_diseno/04_controles_e_interfaz.md) |
| Mecánica de fusión | [`docs/3_diseno/05_fusion.md`](docs/3_diseno/05_fusion.md) |
| Decisiones de Roi | [`docs/3_diseno/06_decisiones.md`](docs/3_diseno/06_decisiones.md) |
| Implementación y fase 0 | [`docs/3_diseno/07_implementacion_fase0.md`](docs/3_diseno/07_implementacion_fase0.md) |
| Histórico (concepto, v1, v2 y revisiones) | [`docs/4_historico/`](docs/4_historico/README.md) |
| Registro paso a paso | [`MEMORIA.md`](MEMORIA.md) |
| Instrucciones para agentes | [`AGENTS.md`](AGENTS.md) |

Código de la aplicación: [`app/`](app/). Los recursos definitivos se incorporarán en la fase de desarrollo.

## Forma de trabajo

Roi dirige y decide; Claude y Codex proponen y desarrollan. Cada hito tendrá una propuesta comprensible, una decisión compartida, una implementación pequeña y una comprobación. El resultado se registra en `MEMORIA.md` y se guarda en Git. Las funciones de realidad virtual se validarán en las Meta Quest 3.
