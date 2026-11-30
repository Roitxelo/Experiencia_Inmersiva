# Plan común hasta la entrega

**Fecha:** 30/11/2026.  
**Estado:** **aprobado por Roi el 30/11/2026** (MEMORIA 34). Unificado por Codex a partir de su secuencia y de la de Claude, y revisado por Claude. Es el plan de trabajo del proyecto; no cambia el diseño ni encarga por sí solo ninguna tarea.

**Referencia:** [diseño vigente](../3_diseno/README.md), [instrucciones comunes](../../AGENTS.md) y [auditoría de cierre](../4_historico/5_revision_3_cierre/21_auditoria_cierre_y_propuesta_produccion_codex.md).

**Situación actual:** pasos 1 y 2 completados el 30/11/2026. La aplicación mínima fue probada por Roi en las Quest 3 mediante HTTPS local y tiene evidencia en vídeo. GitHub Pages publica la compilación por HTTPS; la URL pública y sus recursos fueron comprobados desde un Mac. El siguiente encargo es el paso 3; el inventario del paso 4 puede avanzar en paralelo.

## Pasos hasta el final

1. **✅ Completado · Cerrar la etapa de concepto y diseño.** Limpieza documental realizada, cierre registrado en MEMORIA 35 y cambios guardados y subidos con autorización de Roi. El commit de cierre es `f7914fd`. Queda cerrada esta etapa y disponible la base documental para construir la experiencia.

2. **✅ Completado · Conseguir el mínimo del enunciado en las Quest 3.** `app/` ofrece acceso HTTPS, sesión inmersiva, mandos y tres objetos seleccionables con respuesta visual. Roi lo probó en Quest 3 por la red local y guardó un vídeo. La compilación está publicada en GitHub Pages y la URL pública y sus recursos respondieron correctamente desde un Mac; la comprobación de esa URL en Quest queda para el ensayo de entrega. [Comandos, enlace y evidencia](alojamiento_https.md). Todavía quedan las demás entregas académicas.

3. **Construir y medir los bancos de la fase 0.** Probar lo enumerado en `07_implementacion_fase0.md`: salto, arco y tiro, fusión, agarre, enfundado, lanzamiento a mano, reacción del robot, hápticos y rendimiento inicial. Roi prueba y aporta las mediciones de confort; el agente aplica y documenta los ajustes técnicos de los valores 🧪 conforme a AGENTS. Si hace falta cambiar lo que vive el jugador, se presentan a Roi la evidencia y las opciones. El rendimiento del taller completo se comprueba de nuevo cuando exista ese conjunto.

4. **Preparar en paralelo el inventario de recursos.** Desde ahora puede hacerse la lista de modelos 3D, texturas, sonidos, fuentes y licencias, tomando los objetos de la guía vigente. Se identifican escala, pivotes, colisionadores, animaciones necesarias y ubicación de los recursos. Este frente puede avanzar mientras se realizan los pasos 2 y 3; Roi dirige las decisiones visuales.

5. **Construir el mapa en gris y medido.** Después de las mediciones necesarias del paso 3, crear el taller con geometría sencilla siguiendo `03_cotas_y_mapa.md`. Comprobar dimensiones, conexiones, espacio libre, superficies, puntos seguros y visibilidad. El resultado es un recorrido construible e integrado con los sistemas probados.

6. **Implementar Z0–Z7, una zona por tarea.** Integrar progresivamente los sistemas comunes y los objetos que necesita cada zona. Probar interacción, desbloqueos, fallos, recuperación y paso hacia la siguiente. Cuando funcionen Z0–Z3, medir ese tramo con dos o tres personas, como indica `01_flujo.md` §8. Se registra por separado lo implementado y lo probado en Quest 3.

7. **Sustituir el gris por modelos y sonido.** Incorporar los recursos definitivos conforme cada zona funcione, coordinando sus archivos con programación y mapa. Revisar dirección visual, sensación de escala, materiales, iluminación, sonido y efectos existentes en el diseño. Este paso acompaña al 6; no hace falta esperar a terminar todas las zonas.

8. **Completar las pruebas del conjunto.** Ejecutar los casos de `07` §3 y la tabla de cuatro pruebas del enunciado. Comprobar recuperación, interrupciones, reinicio, confort y rendimiento con el taller completo. Medir duración y comprensión del recorrido; si hicieran falta recortes, seguir el orden aprobado por Roi. Corregir y repetir los casos afectados, guardando resultados y evidencias de la versión probada.

9. **Preparar, ensayar y realizar la entrega.** Reunir la aplicación HTTPS, el código fuente, la descripción de interacciones, la investigación con palabras de Roi, el idioma elegido, la tabla de pruebas, las fuentes y licencias, la memoria y el guion de demostración. Comprobar la versión de entrega desde un arranque limpio, ensayar en el visor y realizar la demostración. Dejar identificada la versión entregada y actualizar el repositorio cuando Roi autorice las subidas.

## Anotaciones importantes

- **Primer hito temporal propuesto:** tener el paso 2 funcionando antes de Navidad de 2026. Se empieza por él en cuanto se cierre el paso 1, para disponer pronto de una versión ejecutable. La fecha exacta de entrega de enero debe confirmarse para reservar tiempo de corrección y ensayo.
- **Trabajo compartido:** programación y mapa escriben en `app/`. Antes de trabajar a la vez se reparten rutas y archivos compartidos. El inventario de recursos puede avanzar de forma independiente desde la documentación.
- **Decisiones y pruebas:** las reglas vigentes se mantienen. Los problemas del visor se documentan y, si requieren cambiar la experiencia, Roi decide entre opciones concretas. Escritorio, emulación y Quest 3 se identifican como entornos de prueba distintos.
- **Estado del plan:** los pasos 1 y 2 están completados. Los pasos restantes se ejecutan mediante sus encargos correspondientes; el siguiente son los bancos de la fase 0.
