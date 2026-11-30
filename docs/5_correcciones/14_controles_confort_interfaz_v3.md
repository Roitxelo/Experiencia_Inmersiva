# Controles, confort, caídas e interfaz · v3

Sustituye a [04_controles_confort_interfaz.md](04_controles_confort_interfaz.md) para la v3 (ese archivo se conserva, con las precisiones de Codex). Resuelve C14, C15, C17, C18 y C21. **Propuesta para validar en la fase 0.**

> **Montaje del arco, la aguja con hilo y el clavo-canica:** por **fusión**, según las decisiones de Roi del 30/11/2026 en [`docs/6_mecanicas/fusion.md`](../6_mecanicas/fusion.md). Ver la regla en el [flujo v3 §3.6](11_flujo_v3.md#36-fusión-decisión-de-roi-30112026) y el apartado *Fusión* de abajo.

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
| Agarre (grip) | Agarrar o soltar objetos. Soltar solo dispara si hay un proyectil encajado y tensado. Soltar con la mano en movimiento lanza el objeto |
| Gatillo | Señalar con el rayo de la **mano libre** (la que no lleva el arco) y **confirmar** en la interfaz |

**Prioridad de entrada:** menú o ficha abiertos → interfaz; después, el tiro en curso; después, el resto. Cerrar un menú no dispara, no salta y no cambia la munición.

**Disparar:** con el arco en una mano, la otra va al hombro y agarra un proyectil. Al acercarlo a la goma (6–8 cm), encaja solo. Se tensa alejando la mano, con la vibración creciendo, y al soltar el agarre sale el disparo.

**Clavo-canica:** se encaja y se dispara como cualquier proyectil. Vuela como **un único objeto** (licencia de juego, C13).

**Fusión:** con un objeto agarrado en cada mano (grip en las dos), se juntan las manos a menos de 10 cm entre los puntos de unión y se mantienen. No hace falta ningún botón: basta con seguir agarrando. Duraciones: arco 3 s, aguja con hilo 2 s, clavo-canica 2 s la primera vez y 1 s las siguientes. Soltar el grip de cualquiera de las dos manos cancela. Los dos mandos vibran con intensidad creciente y dan un pulso fuerte al terminar. El arco debe estar colgado en el cinto. El resultado aparece en la mano del objeto base (clip, aguja o clavo); en modo zurdo, igual.

**Lanzar a mano:** soltar el grip con la mano en movimiento (por encima de un umbral de velocidad que se ajusta en la fase 0) lanza el objeto con la velocidad media de la mano en los últimos fotogramas. Lo lanzado a mano **nunca resuelve un puzle**: no corta, no perfora, no pulsa y no empuja mecanismos. Canicas y clavo-canica lanzados vuelven como canicas sueltas al cinto a los 2 s. La siguiente preparación requiere otro clavo con chicle y fusión de 1 s. La aguja con hilo lanzada a mano no engancha el ojal: se recoge si es accesible o se abandona mediante el corte de recuperación descrito abajo.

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
- **Objetos fuera de alcance:** clip, goma y canicas (también los lanzados a mano) vuelven a una posición accesible conservando su estado, sin copias. Los proyectiles lanzados a mano cuentan para el límite de 24.

## 5. Interfaz React

| Pantalla | Dónde | Contenido |
|---|---|---|
| Inicio | 2D | Título, comprobación de `immersive-vr`, **Entrar en VR** y opciones |
| Opciones | Inicio y menú de muñeca | Confort, modo zurdo, volumen |
| Menú de muñeca | VR (Y) | Libreta, "Recoger canicas" (solo antes del salto; bloqueado durante el fundido), "Cortar hilo de la aguja" (solo Z1, con aguja con hilo activa y rampa aún sin resolver), "Volver al último punto seguro", opciones, salir |
| Final | VR y 2D | Tiempo total y "Jugar otra vez" |
| Depuración | Solo en desarrollo | FPS, ir a una zona, ver colisionadores y puntos seguros |

**Estado:** un único almacén (Zustand) para los eventos discretos: zona, desbloqueos, puntos seguros, inventario y opciones. Las poses y animaciones van en refs y `useFrame`, no en el estado de React.

**Reinicio y sesión (C18):**
- "Jugar otra vez" restablece de una vez el estado, el inventario, los anclajes, los mecanismos y la escala del jugador (12 cm).
- Si se pierde la sesión XR o el seguimiento: pausa de la simulación. Al volver, el jugador aparece en el último punto seguro.
- El final ("vuelves a tu tamaño") es solo una animación de cámara. No cambia la escala guardada.

## 6. Recuperación del hilo y de las canicas · decisión de Roi, 30/11/2026

- **Cortar hilo de la aguja:** abrir menú con Y y confirmar la acción con el gatillo. En modo zurdo se emplean los controles equivalentes del espejo. No se asigna otra función al botón de salto ni al cambio de munición. La acción solo afecta al hilo de recuperación de Z1: no corta hilos de puzles ni forma la rampa.
- Solo se ofrece con una aguja con hilo activa, sin disparo tensado ni fusión en curso y antes de resolver la rampa. Si el jugador está tirando del hilo, el corte cancela ese tirón. Cancela también cualquier vuelo o anclaje pendiente de esa aguja. Se abandona la instancia antigua, se habilita un nuevo cabo y la siguiente aguja requiere fusión de 2 s. El resto del progreso se conserva.
- La aguja abandonada puede conservarse como decoración con hilo colgante o retirarse por reciclado visual; deja de ser agarrable y de estar conectada al ovillo. No vuelve automáticamente montada.
- **Canicas:** al recuperar se retiran el clavo, chicle y anclaje o vuelo del conjunto anterior. Vuelve una sola canica suelta por identidad; preparar el siguiente conjunto requiere clavo con chicle y fusión de 1 s. El límite de proyectiles no puede producir copias ni consumir esa identidad.
