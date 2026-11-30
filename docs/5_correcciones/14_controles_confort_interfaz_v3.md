# Controles, confort, caídas e interfaz · v3

Sustituye a [04_controles_confort_interfaz.md](04_controles_confort_interfaz.md) para la v3 (ese archivo se conserva, con las precisiones de Codex). Resuelve C14, C15, C17, C18 y C21. **Propuesta para validar en la fase 0.**

> **Montaje del arco y del clavo-canica:** depende de las 5 decisiones abiertas de [`docs/6_mecanicas/fusion.md`](../6_mecanicas/fusion.md). Hasta que Roi decida, la v3 mantiene los gestos de la v2 (abrir el clip con las dos manos y estirar la goma; tocar el chicle con el clavo y después la canica) y marca esos pasos con 🔀.

---

## 1. Mapa de mandos

Diestros. En modo zurdo, el mapa es un **espejo completo**: se intercambian manos, joysticks y botones.

| Control | Acción |
|---|---|
| Joystick izquierdo | Caminar (continuo, 2 m/s percibidos) |
| Joystick derecho ← → | Giro por pasos de 30° (opcional: suave) |
| Joystick derecho ↑ ↓ | Nada |
| A | Saltar (1,0 m de altura y 1,8 m de alcance, fijos) |
| B | Inspeccionar lo apuntado o cerrar la ficha abierta |
| X | Elegir el tipo del **siguiente** proyectil (solo los ya desbloqueados). No cambia el que está tensado ni un clavo-canica ya montado |
| Y | Abrir o cerrar el menú de muñeca. **Solo con Y**: mirar la muñeca no lo abre |
| Agarre (grip) | Agarrar o soltar objetos. Soltar solo dispara si hay un proyectil encajado y tensado |
| Gatillo | Señalar con el rayo de la **mano libre** (la que no lleva el arco) y **confirmar** en la interfaz |

**Prioridad de entrada:** menú o ficha abiertos → interfaz; después, el tiro en curso; después, el resto. Cerrar un menú no dispara, no salta y no cambia la munición.

**Disparar:** con el arco en una mano, la otra va al hombro y agarra un proyectil. Al acercarlo a la goma (6–8 cm), encaja solo. Se tensa alejando la mano, con la vibración creciendo, y al soltar el agarre sale el disparo.

**Clavo-canica:** se encaja y se dispara como cualquier proyectil. Vuela como **un único objeto** (licencia de juego, C13).

## 2. Confort

| Medida | Por defecto | Opción |
|---|---|---|
| Viñeta al moverse y al saltar | Activada | Intensidad o desactivar |
| Giro | Por pasos de 30° | Suave |
| Salto asistido | Desactivado | Apuntas a una superficie autorizada a tu alcance y el salto sigue una parábola hasta ella. Valida el estado y los obstáculos, y nunca apunta a un punto que no se pueda alcanzar saltando |
| Postura | De pie | Sentado: ajusta la altura de los ojos a 1,65 m percibidos, sin elevarlos más |

Los saltos del recorrido son de 0,9 m percibidos (C02). Cambiar los saltos por un fundido sería un cambio de decisión: se plantea a Roi solo si la fase 0 demuestra que marean.

## 3. Caídas

Ver [13 §7](13_cotas_y_mapa_v3.md#7-puntos-seguros-y-caídas). Se considera caída aterrizar fuera del recorrido o bajar más de 6,5 cm de golpe. Hay un fundido de 0,5 s y se vuelve al último punto seguro. Tocar el robot en marcha devuelve a PS5.

## 4. Rendimiento y estados

- **Proyectiles:** como máximo 24 visibles en la escena. Al pasar de ahí, el más antiguo se desvanece. Los que han tenido efecto en un puzle (los clavados en la goma, los cajones, el OFF o el pestillo) cumplen su función en el instante del impacto, y su desaparición no deshace nada.
- **Lluvia de clavos:** dura 2 s y se convierte en una montañita estática.
- **Objetos fuera de alcance:** clip, goma y canicas vuelven a una posición accesible conservando su estado, sin copias.

## 5. Interfaz React

| Pantalla | Dónde | Contenido |
|---|---|---|
| Inicio | 2D | Título, comprobación de `immersive-vr`, **Entrar en VR** y opciones |
| Opciones | Inicio y menú de muñeca | Confort, modo zurdo, volumen |
| Menú de muñeca | VR (Y) | Libreta, "Recoger canicas" (solo antes del salto; bloqueado durante el fundido), "Volver al último punto seguro", opciones, salir |
| Final | VR y 2D | Tiempo total y "Jugar otra vez" |
| Depuración | Solo en desarrollo | FPS, ir a una zona, ver colisionadores y puntos seguros |

**Estado:** un único almacén (Zustand) para los eventos discretos: zona, desbloqueos, puntos seguros, inventario y opciones. Las poses y animaciones van en refs y `useFrame`, no en el estado de React.

**Reinicio y sesión (C18):**
- "Jugar otra vez" restablece de una vez el estado, el inventario, los anclajes, los mecanismos y la escala del jugador (12 cm).
- Si se pierde la sesión XR o el seguimiento: pausa de la simulación. Al volver, el jugador aparece en el último punto seguro.
- El final ("vuelves a tu tamaño") es solo una animación de cámara. No cambia la escala guardada.
