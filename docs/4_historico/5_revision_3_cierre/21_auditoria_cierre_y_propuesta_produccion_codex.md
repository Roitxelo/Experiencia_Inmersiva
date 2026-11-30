# Auditoría de cierre de la Parte 1 y propuesta para comenzar la producción

**Fecha:** 30/11/2026.  
**Autor:** Codex, a petición de Roi.  
**Proyecto:** Experiencia inmersiva · Meta Quest 3 · React Three Fiber + `@react-three/xr`.

Este documento reúne el informe de estado entregado por chat y una ampliación sobre la organización del repositorio y el trabajo que viene después. La auditoría corresponde al repositorio en el commit `826cc9b`, antes de guardar este informe. Las propuestas de la segunda parte no están aplicadas ni constituyen decisiones nuevas de Roi.

No se revisa el diseño del juego ni se proponen mecánicas, objetos, controles o reglas nuevos. No se han aplicado las correcciones K01–K06. Para esta entrega solo se crea este informe y se actualizan su índice histórico y `MEMORIA.md`.

## 1. Informe de auditoría de cierre

### Veredicto

**Cerrable con ajustes.** El cierre documental del diseño está registrado, pero quedan pequeñas discrepancias de texto, enlaces rotos y un commit pendiente de subir; el prototipo del enunciado sigue pendiente.

El enunciado no define una entrega llamada «Parte 1». Aquí se distingue el cierre documental del concepto y el diseño de la entrega completa del reto. No se exige terminar el juego para reconocer el cierre documental.

### Qué se ha comprobado y está bien

- Los índices y enlaces del diseño vigente funcionan. Entre los **334 enlaces locales** revisados, los seis rotos están en un informe histórico; no se han detectado anclas rotas.
- `AGENTS.md`, `README.md` y `docs/README.md` reflejan la v3 congelada, la separación del histórico y el desarrollo todavía pendiente.
- Las decisiones de las entradas 30–31 de `MEMORIA.md` están recogidas. Coinciden las reglas principales, las duraciones de fusión, los tres hilos, los tres cajones y el único salto espacial.
- Las casillas pendientes corresponden al mapa y las pruebas futuras, no a nuevas decisiones de diseño.
- En el momento de la auditoría, el repositorio interior estaba limpio, sin archivos sin seguimiento. `git fsck` no comunicó corrupción.
- Se comprobaron por HTTP las 20 direcciones HTTPS distintas presentes en el diseño vigente y la investigación. Una devolvió 404 y otra redirigió a una página de contenido retirado. Obtener HTTP 200 no certifica por sí solo la vigencia del contenido de las demás fuentes.

### Tabla de hallazgos

Las rutas de esta tabla son relativas a la raíz del repositorio `Experiencia_Inmersiva/`. Las referencias a archivos vacíos no llevan número de línea.

| ID | Gravedad | Archivo:línea | Hallazgo | Propuesta |
|---|---|---|---|---|
| K01 | baja | `docs/3_diseno/01_flujo.md:162`; `docs/3_diseno/03_cotas_y_mapa.md:128` | El anclaje inferior se describe como «hasta la altura de tus ojos», pero su límite aprobado es 1,8 m. Las convenciones sitúan los ojos a 1,65 m (`03`, línea 12). | Mantener los 1,8 m aprobados y corregir únicamente la referencia a los ojos. |
| K02 | baja | `docs/3_diseno/01_flujo.md:53`; `docs/3_diseno/04_controles_e_interfaz.md:62` | El resumen de inventario menciona como excepción al reciclado el clavo-canica **anclado**; controles incluye todos sus estados. Es una diferencia de cobertura entre el resumen y el detalle. | Completar el resumen con los estados ya documentados en 04. |
| K03 | baja | `docs/3_diseno/01_flujo.md:97` | El esquema conserva «robot tapa B», aunque `03_cotas_y_mapa.md:120` sustituye expresamente esa explicación por la franja limpia. | Actualizar la etiqueta del esquema conforme a la regla aprobada. |
| K04 | baja | `docs/3_diseno/01_flujo.md:50`; `docs/3_diseno/05_fusion.md:124`, `:128`, `:183`, `:198`, `:344` | Quedan etiquetas antiguas: enlace llamado «14», título «nuestras dos recetas» cuando hay tres, nombre antiguo de controles en §6 y menciones en presente a la v2. La exploración histórica está advertida en `05:19`, pero conserva recomendaciones superadas. | Limpiar nombres y etiquetas; identificar las recomendaciones antiguas como históricas, manteniendo las decisiones cerradas. |
| K05 | baja | `docs/3_diseno/05_fusion.md:374`; `:371` | La fuente `https://pmndrs.github.io/xr/docs/getting-started/all-hooks` devuelve **404**. El curso de Unity redirige a `/deprecated`. | Actualizar la primera referencia y señalar la retirada del curso. |
| K06 | baja | `docs/4_historico/4_revision_2_v3/15_informe_codex_v3.md:38`–`:43` | Las seis referencias finales apuntan a rutas absolutas de las carpetas eliminadas `5_correcciones` y `6_mecanicas`. Por tanto, la afirmación de `MEMORIA.md:573`, «todos los enlaces internos» arreglados, no se cumple completamente. | Reparar los destinos o añadir correspondencias actuales, conservando el texto original del informe. |
| K07 | media | `.git/refs/heads/main:1`; `.git/refs/remotes/origin/main:1` | Hay **un commit sin subir**, confirmado consultando GitHub: `826cc9b`, «Añade las instrucciones para agentes…». GitHub permanecía en `5c5da81`. | Subirlo cuando Roi lo autorice. El dato describe la auditoría anterior a esta entrega. |
| K08 | info | `.git/stale-HEAD-lock`; `.git/stale-maintenance-lock` — vacíos | Existen dos archivos `stale-*`. `fsck` también encuentra un commit, un árbol y un blob sin referencias. No demuestra corrupción ni bloqueo activo. | No tratarlos como trabajo pendiente ni borrarlos automáticamente. |
| K09 | info | `AGENTS.md:59`; `../.git/HEAD:1`; `../Experiencia_Inmersiva.zip` | La carpeta superior conserva otro Git sin commits, `.DS_Store` y un ZIP. La advertencia de AGENTS es correcta. El ZIP está fuera del repositorio del proyecto. | Mantener el repositorio interior como único repositorio de trabajo; no incorporar el ZIP. |
| K10 | media | `docs/2_investigacion/reto5_investigacion_guiada.md:3` | La investigación exigida por el enunciado continúa expresamente como borrador para revisar con palabras de Roi. | Roi debe revisarla y hacer propias las respuestas. |
| K11 | info | `README.md:34`; `AGENTS.md:48`; `docs/1_enunciado/Reto - Experiencia inmersiva.docx`, §§3–8 | No existe todavía `app/`. El enunciado exige prototipo, pruebas y demostración, pero no define una entrega denominada «Parte 1». | Explicitar que se cierra la fase documental; mantener pendientes los requisitos ejecutables del reto. |

Los hallazgos K01–K04 son de redacción y referencias. No justifican reabrir el diseño. K08–K09 describen restos comprobados, sin convertirlos en bloqueos artificiales del cierre.

### Qué falta para cerrar

**De Roi:**

- Revisar la investigación con sus palabras.
- Decidir el idioma de la entrega, pendiente en [06_decisiones.md, §4](../../3_diseno/06_decisiones.md#4-pendiente-de-roi-fuera-del-diseño).
- Confirmar qué alcance académico denomina «Parte 1», si existe una división adicional comunicada por el profesor. Esa división no consta en el enunciado guardado.

**De un agente:**

- Realizar, cuando se encargue, la limpieza documental K01–K06 sin cambiar las decisiones.
- Subir el commit pendiente cuando Roi lo autorice.
- Mantener separados el cierre documental y las evidencias del prototipo.

**Para completar el reto del enunciado:** faltan la aplicación WebXR accesible desde el visor, el mínimo de tres objetos con selección y respuesta visual, el código fuente, los resultados de las pruebas, la descripción de interacciones y la demostración. Son requisitos de los §§3, 5, 7 y 8 del [enunciado original](../../1_enunciado/Reto%20-%20Experiencia%20inmersiva.docx). El agente puede implementar y preparar las entregas; Roi participa en las pruebas y la demostración con las Quest 3.

## 2. Análisis de la estructura actual

### 2.1 Dónde está el proyecto

El repositorio correcto es:

```text
/Users/roibl/Desktop/PROYECTOS/EXPERIENCIA_INMERSIVA/Experiencia_Inmersiva/
```

La carpeta superior es un contenedor local. Su Git vacío y su ZIP no forman parte del proyecto versionado. Los agentes deben abrirse dentro del repositorio interior, como establece la entrada 31 de la memoria.

La estructura comprobada es:

```text
Experiencia_Inmersiva/
├── AGENTS.md
├── CLAUDE.md
├── README.md
├── MEMORIA.md
├── .gitignore
└── docs/
    ├── README.md
    ├── 1_enunciado/
    │   └── Reto - Experiencia inmersiva.docx
    ├── 2_investigacion/
    │   └── reto5_investigacion_guiada.md
    ├── 3_diseno/
    │   ├── README.md
    │   └── 01–07: flujo, objetos, cotas, controles, fusión,
    │             decisiones e implementación/fase 0
    └── 4_historico/
        ├── README.md
        ├── 1_concepto/
        ├── 2_diseno_v1/
        ├── 3_revision_1_v2/
        ├── 4_revision_2_v3/
        └── 5_revision_3_cierre/
```

`app/` y `docs/5_produccion/` todavía no existen. Su ubicación sí está decidida por Roi en `MEMORIA.md`, entrada 31. Crearlas corresponderá al inicio del desarrollo y la producción.

### 2.2 Qué se organiza en cada sitio

| Ubicación | Responsabilidad | Cómo se consulta y mantiene |
|---|---|---|
| `README.md` | Presentación y estado general | Resumen breve y entrada a la documentación. No necesita repetir el flujo entero. |
| `AGENTS.md` | Instrucciones comunes de trabajo | Se lee al empezar. Define autoridad documental, alcance, Git y registro del trabajo. |
| `CLAUDE.md` | Remisión de Claude al documento común | Contiene exactamente `@AGENTS.md`; centraliza las instrucciones sin duplicarlas. |
| `MEMORIA.md` | Historia cronológica del proyecto | Registra lo que ocurrió, quién lo hizo, decisiones, concreciones y pendientes. No sustituye a un tablero de tareas actuales. |
| `docs/1_enunciado/` | Requisitos originales de clase | Se conserva el original. Sirve para comprobar las entregas. |
| `docs/2_investigacion/` | Aprendizaje y respuestas personales | Roi revisa las respuestas; las fuentes y fechas permanecen identificadas. |
| `docs/3_diseno/` | Qué experiencia se construye | Fuente vigente. 03 manda en cifras; 01 en reglas. El resto desarrolla objetos, interacción y técnica. |
| `docs/4_historico/` | Cómo se llegó al diseño | Referencia para la memoria y la presentación. No se usa para extraer reglas actuales. Este informe pertenece aquí. |
| `docs/5_produccion/` — futuro | Cómo se está construyendo y qué se ha probado | Tareas, mediciones, modelos, integración y evidencias. Referencia al diseño sin generar otra versión del flujo. |
| `app/` — futuro | Aplicación ejecutable y recursos del juego | Código, configuración, dependencias, recursos de ejecución y pruebas automatizadas pertinentes. |

**Valoración:** la separación actual es adecuada para pasar del diseño a la construcción. La siguiente necesidad organizativa es documentar el estado de producción y las evidencias de las pruebas. No hace falta reorganizar otra vez `3_diseno/` ni abrir una nueva ronda de informes de diseño.

## 3. AGENTS.md y CLAUDE.md

### 3.1 Lo que resuelven

[AGENTS.md](../../../AGENTS.md) establece una jerarquía clara, obliga a leer según la tarea y protege las decisiones de Roi. También fija `app/`, los documentos de producción, el castellano para nombres y comentarios, los commits como Roitxelo y la prohibición de hacer push sin petición.

[CLAUDE.md](../../../CLAUDE.md) mantiene una única referencia: `@AGENTS.md`. La estructura evita mantener dos instrucciones largas que puedan acabar contradiciéndose. Esta auditoría comprueba su contenido, no el comportamiento de importación de una sesión concreta de Claude Code.

### 3.2 Qué añadiría al comenzar a programar

Propondría mantener el AGENTS raíz como documento común y crear **`app/AGENTS.md`**, ya previsto en su §4. Su contenido debería describir hechos comprobados cuando exista la aplicación:

1. Directorio desde el que se ejecutan los comandos y gestor de paquetes utilizado.
2. Comandos reales de instalación, desarrollo, compilación y comprobación, tomados de `package.json`.
3. Procedimiento reproducible de acceso HTTPS desde las Quest 3, con los pasos que ejecuta Roi.
4. Prueba en escritorio o emulación disponible y sus límites frente al visor real.
5. Ubicación del estado, los controles, el mapa, los objetos y los recursos.
6. Cómo ejecutar los casos de prueba de `07_implementacion_fase0.md` y dónde guardar resultados.
7. Convenciones técnicas locales y archivos compartidos que deben coordinarse.

Los nombres de APIs y dependencias externas conservarían sus identificadores originales. El código propio seguiría la decisión de usar castellano.

Para Codex usaría ese mismo AGENTS y la ficha de tarea compartida descrita más abajo. Las particularidades técnicas se registrarían en `app/AGENTS.md` y en producción, de forma que Claude pueda continuar una tarea sin depender de este chat.

### 3.3 Coordinación que falta concretar al arrancar

Los frentes «programación» y «mapa» escriben ambos en `app/`. La división por frente es útil, pero todavía no hay archivos que permitan repartirlos de forma concreta. Antes de trabajar simultáneamente conviene indicar qué rutas toca cada tarea y quién integra los cambios compartidos, especialmente dependencias, estado y entrada de la aplicación.

La última entrada de `MEMORIA.md` explica la tarea más reciente. Al crecer el proyecto, la visión de todas las tareas abiertas debería consultarse en un documento de estado actual. Eso complementa la memoria, que conserva su función cronológica.

Estas son propuestas operativas de Codex; no se ha cambiado AGENTS ni CLAUDE.

## 4. Archivos de producción propuestos

La estructura siguiente es una **propuesta de Codex**. Se crearían los documentos conforme empiece su trabajo, evitando llenar el repositorio de plantillas vacías.

```text
docs/5_produccion/
├── README.md
├── 00_estado.md
├── 01_resultados_fase0.md
├── 02_mapa_medido.md
├── 03_modelos_y_licencias.md
├── 04_integracion_por_zonas.md
├── 05_pruebas_y_rendimiento.md
├── evidencias/
└── entrega/
    ├── descripcion_interacciones.md
    └── guion_demostracion.md
```

| Archivo propuesto | Contenido concreto | Cuándo se necesita |
|---|---|---|
| `README.md` | Índice de producción y enlaces al diseño de referencia | Al abrir la carpeta. |
| `00_estado.md` | Hito actual, tareas, responsable, rutas, dependencias, resultado esperado y próximo paso | Desde la primera tarea de programación. |
| `01_resultados_fase0.md` | Resultados de los bancos de prueba de `07` §2, con versión probada, dispositivo, mediciones y observaciones | Con el primer banco de prueba. |
| `02_mapa_medido.md` | Planta, corte, correspondencia de coordenadas, superficies y puntos seguros del mapa construido | Después de las mediciones necesarias de fase 0. Referencia a `03_cotas_y_mapa.md`. |
| `03_modelos_y_licencias.md` | Inventario vinculado a `02_objetos.md`: modelo, zona, fuente, autor, licencia, escala, pivote, colisionador y ruta del recurso | Puede comenzar junto al prototipo técnico. |
| `04_integracion_por_zonas.md` | Estado Z0–Z7: implementación disponible, referencias del diseño, dependencias, prueba realizada y siguiente integración | Cuando empiece la primera zona. No reescribe su recorrido. |
| `05_pruebas_y_rendimiento.md` | Casos de `07` §3, pruebas completas y tabla del enunciado §7, incluyendo incidencias y repetición tras corregirlas | Con la primera integración que requiera comprobar varios sistemas. |
| `evidencias/` | Capturas, mediciones exportadas y vídeos breves necesarios para demostrar las pruebas | Cuando existan resultados. Cada evidencia se enlaza desde su registro. |
| `entrega/descripcion_interacciones.md` | Descripción académica de lo que realmente funciona, con referencias a la aplicación | Al preparar la entrega. |
| `entrega/guion_demostracion.md` | Pasos, duración, material y requisitos de la demostración en el visor | Al preparar la demostración. |

El registro `03_modelos_y_licencias.md` incluiría también sonidos y texturas utilizados, identificando el tipo de recurso. Así las fuentes de recursos quedan reunidas. Las referencias de licencia y las atribuciones obligatorias acompañarían los recursos distribuidos con la aplicación.

La estructura de `app/` se concretaría al crear el prototipo. Como reparto inicial de responsabilidades propongo:

| Ubicación propuesta | Qué contendría |
|---|---|
| `app/AGENTS.md` | Instrucciones técnicas verificadas. |
| `app/package.json` y archivo de bloqueo del gestor elegido | Dependencias y comandos reproducibles. |
| `app/src/Aplicacion.tsx` | Composición general de la aplicación. |
| `app/src/xr/` | Entrada y salida de sesión, mandos e interacción con WebXR. |
| `app/src/jugador/` | Movimiento, arco equipado y comportamiento del jugador aprobado. |
| `app/src/estado/` | Progreso, inventario y eventos discretos compartidos. |
| `app/src/objetos/` | Agarre, fusión, proyectiles y mecanismos, conforme se implementen. |
| `app/src/mundo/` | Mapa, superficies, puntos seguros y zonas. |
| `app/src/interfaz/` | Inicio, opciones, inspección, menú y final. |
| `app/src/pruebas/` | Bancos técnicos de desarrollo; separados del recorrido normal. |
| `app/public/recursos/` | Modelos, texturas y sonidos que carga la experiencia. |

Esta distribución es orientativa. Se empezaría con lo imprescindible para la escena mínima y se separarían módulos cuando aparezca código real. Los originales editables de los recursos, si se generan, tendrían su ubicación documentada en el inventario; la aplicación cargaría sus exportaciones de ejecución.

## 5. Flujos de trabajo propuestos

### 5.1 Flujo común para cada tarea

1. Leer AGENTS, el estado actual y las secciones de diseño pertinentes.
2. Delimitar la tarea en `00_estado.md`: objetivo, responsable, rutas y comprobación de terminación.
3. Implementar una unidad que se pueda ejecutar o revisar. Las concreciones técnicas se identifican como tales.
4. Ejecutar las comprobaciones pertinentes. Una prueba de escritorio se registra como escritorio; una emulada, como emulada; solo se marca «Quest 3» cuando se haya probado allí.
5. Registrar resultado e incidencia en el documento de producción correspondiente. Si hace falta una prueba de Roi, dejar pasos concretos y resultado esperado.
6. Ante un problema que requiera cambiar el diseño, documentar la evidencia y consultar a Roi según AGENTS §3. La implementación que sí está cubierta puede continuar.
7. Actualizar estado y memoria, revisar los cambios y guardar un commit pequeño a nombre de Roitxelo. Hacer push solo cuando Roi lo pida.

**Ficha de tarea propuesta**, dentro de `00_estado.md`:

```text
ID y título:
Objetivo verificable:
Responsable:
Referencias del diseño:
Archivos o carpetas que se tocarán:
Dependencias:
Estado: pendiente / en curso / pendiente de prueba / terminada
Qué se ha comprobado y en qué entorno:
Incidencias o decisión de Roi necesaria:
Próximo paso:
Commit o evidencia, cuando exista:
```

### 5.2 Fase 0: primera experiencia ejecutable

Primero se prepara el esqueleto de la aplicación y el acceso seguro desde el visor. Se comprueba el mínimo del enunciado: escena, tres objetos, sesión inmersiva, mandos, selección y respuesta visual.

Después se incorporan bancos técnicos pequeños, con geometría sencilla, para medir lo enumerado en `07` §2: movimiento y saltos, arco y tiro, fusión, hápticos, enfundado, lanzamiento a mano y reacción del robot. Se ejecutan los casos pertinentes de `07` §3 al disponer de esos sistemas.

Cada resultado guarda fecha, commit probado, navegador y dispositivo, procedimiento, valor esperado, valor medido y observaciones de Roi. Una ausencia de prueba se marca como pendiente, sin convertir una estimación en una validación.

La medición de rendimiento de un banco aislado sirve como referencia inicial. La prueba con el taller completo, proyectiles y partículas se registra cuando ese conjunto exista; no se da por hecha con una escena mínima.

### 5.3 Mapa medido

Con las mediciones necesarias se construye el taller en gris: volúmenes sencillos, escala consistente y las conexiones aprobadas. Se incorporan alturas, superficies, puntos seguros, espacio libre y líneas de visión de `03`.

El documento de producción guarda la correspondencia entre las medidas del diseño y las coordenadas implementadas, junto con planta y corte obtenidos del mapa. Una medición que aconseje cambiar un valor se registra como resultado; su aplicación sigue las reglas de autoridad y aprobación de AGENTS. No se crean dos tablas normativas diferentes de cotas.

### 5.4 Objetos, aspecto y sonido

El inventario puede avanzar mientras se prepara la fase 0. Se parte de los objetos de la guía vigente y se identifica qué requiere animación o estados visuales y qué sirve como entorno.

Cada recurso se importa con su escala y pivote comprobados, su licencia identificada y un colisionador adecuado. Se sustituye el volumen gris cuando la interacción de esa zona ya funciona. Los sonidos se vinculan a las acciones existentes, sin añadir nuevas pistas o reglas de juego por iniciativa del agente.

Roi participa en la dirección visual y en las decisiones que afecten a lo que percibe el jugador. El agente puede preparar comparaciones de recursos, muestras y estimaciones de coste antes de plantear esas decisiones.

### 5.5 Integración Z0–Z7

Se sigue el orden vigente, una zona por tarea. La zona incorpora sus objetos, interacción, desbloqueos, fallos y punto seguro según 01–04. El registro de integración enlaza esas secciones y dice qué está implementado.

Antes de dar una integración por comprobada se revisa el paso desde la zona anterior y hacia la siguiente, además de los casos de recuperación e interrupción aplicables. Primero se usa el gris funcional y después los recursos definitivos.

### 5.6 Pruebas completas y entrega

Se completan las pruebas de `07` §3 y la tabla del enunciado §7. Se miden rendimiento y confort en el visor, y la duración con el procedimiento de `01` §8. Se conserva el orden de recortes ya aprobado si llega a ser necesario aplicarlo.

Con el estado real de la aplicación se preparan la descripción de interacciones, la demostración y los enlaces de entrega. Roi completa la investigación personal, decide el idioma y participa en la demostración.

## 6. Reparto inicial y siguiente encargo recomendado

El reparto más útil al arrancar sería:

| Frente | Primer resultado concreto | Dependencia |
|---|---|---|
| Programación | Prototipo mínimo accesible desde las Quest 3 y primer registro de prueba | Acceso de Roi al visor para comprobarlo. |
| Objetos y recursos | Inventario de la guía, necesidades de modelado y fuentes/licencias | Puede prepararse desde la documentación vigente. |
| Mapa | Taller en gris medido e integrado | Resultados necesarios de fase 0 y coordinación con programación. |
| Documentación y presentación | Estado de tareas y evidencias; después, descripción y demostración | Se alimenta del trabajo realizado. |

Codex puede asumir el prototipo y su integración; Claude puede preparar el inventario y la documentación de producción. Es una propuesta de reparto para que Roi asigne los encargos, no una delegación ejecutada durante este trabajo.

**Siguiente encargo recomendado:** crear el prototipo de fase 0 dentro de `app/`, documentar sus comandos reales y conseguir que Roi seleccione tres objetos desde las Quest 3. En paralelo puede prepararse el inventario de recursos. El primer resultado de la nueva etapa debería ser una experiencia ejecutable con una prueba registrada.

Los únicos archivos auxiliares nuevos que necesitaría desde ese primer encargo serían `app/AGENTS.md`, el índice de producción, `00_estado.md` y `01_resultados_fase0.md`; el inventario se crearía al comenzar el frente de objetos. El resto aparecería cuando empiece el trabajo correspondiente.

## 7. Alcance de esta entrega

Se guarda este informe en el histórico de cierre y se añaden su enlace al índice histórico y la entrada 32 a la memoria. No se modifican el diseño, AGENTS ni CLAUDE. No se crean todavía `app/` ni los documentos propuestos de producción.

La auditoría y sus comprobaciones Git corresponden al estado previo a guardar estos documentos. Esta entrega añade cambios documentales locales; no se ha hecho commit ni push de ellos.
