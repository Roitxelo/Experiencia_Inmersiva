# Controles, confort, caídas e interfaz

**Versión:** 3 · **congelada el 30/11/2026** · vigente. **Historial:** las versiones anteriores y las revisiones están en [`4_historico`](../4_historico/README.md).  
**Documentos del diseño:** [flujo](01_flujo.md) · [objetos](02_objetos.md) · [cotas y mapa](03_cotas_y_mapa.md) · [controles e interfaz](04_controles_e_interfaz.md) · [fusión](05_fusion.md) · [decisiones](06_decisiones.md) · [implementación y fase 0](07_implementacion_fase0.md) · [índice](README.md)

> **Montaje del arco, la aguja con hilo y el clavo-canica:** por **fusión**, según las decisiones de Roi del 30/11/2026 en [fusión](05_fusion.md). Ver la regla en el [flujo §3.6](01_flujo.md#36-fusión-decisión-de-roi-30112026) y el apartado *Fusión* de abajo.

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
| Agarre (grip) | Agarrar o soltar objetos. Soltar solo dispara si hay un proyectil encajado y tensado. Soltar con la mano en movimiento lanza el objeto (salvo el arco). **El arco solo se enfunda si lo sueltas cerca de la cadera** (decisión de Roi); soltado en otro sitio cae y vuelve solo al cinto a los 2 s (si se vuelve a coger antes, no vuelve). La primera vez que se sostiene, una silueta discreta en la cadera enseña dónde enfundarlo (Gemini H04) |
| Gatillo | Señalar con el rayo y **confirmar** en la interfaz. El rayo sale de **la mano que pulsa el gatillo**, sea cual sea. La única excepción es la mano que sostiene el arco: su gatillo no hace nada, para no apuntar sin querer al tensar (R09) |

**Prioridad de entrada:** menú o ficha abiertos → interfaz; después, el tiro en curso; después, el resto. Cerrar un menú no dispara, no salta y no cambia la munición.

**Disparar:** con el arco en una mano, la otra va al hombro y agarra un proyectil. Al acercarlo a la goma (6–8 cm), encaja solo. Se tensa alejando la mano, con la vibración creciendo, y al soltar el agarre sale el disparo.

**Clavo-canica:** se encaja y se dispara como cualquier proyectil. Vuela como **un único objeto** (licencia de juego, C13).

**Fichas de inspección (E12, restaurado):** el rayo alcanza 20 m percibidos (desde PS5 llega a la base de carga y al robot). La ficha aparece **fija en el espacio** a ~1 m de la vista y no sigue al objeto. El robot, la plomada y las canicas en vuelo tienen un área de selección ampliada.

**Fusión:** con un objeto agarrado en cada mano (grip en las dos), se juntan las manos a menos de 10 cm entre los puntos de unión y se mantienen. No hace falta ningún botón: basta con seguir agarrando. Duraciones: arco 3 s, aguja con hilo 2 s, clavo-canica 2 s la primera vez y 1 s las siguientes. Soltar el grip de cualquiera de las dos manos cancela. Los dos mandos vibran con intensidad creciente y dan un pulso fuerte al terminar. El arco debe estar colgado en el cinto. El resultado aparece en la mano del objeto base (clip, aguja o clavo); en modo zurdo, igual.
- **Al completarse (R07):** todo ocurre de una vez: se consumen los dos objetos, el resultado aparece en la mano base, la otra mano queda **vacía y libre**, y el progreso y la gracia vuelven a cero. Para agarrar algo con la mano liberada hay que **volver a pulsar** el grip.
- **Cada intento es de una pareja concreta:** si cambias uno de los dos objetos, el progreso empieza de cero.
- **El chicle es del clavo, no del jugador (R08):** la bolita rosa pertenece al clavo que tocó el paquete. Si ese clavo se suelta, se dispara o se lanza sin fusionar, el chicle se va con él, y el siguiente clavo del carcaj sale sin chicle.

**Lanzar a mano:** soltar el grip con la mano en movimiento (por encima de un umbral de velocidad que se ajusta en la fase 0) lanza el objeto con la velocidad media de la mano en los últimos fotogramas. Lo lanzado a mano **nunca resuelve un puzle**: no corta, no perfora, no pulsa y no empuja mecanismos. Canicas y clavo-canica lanzados vuelven al cinto a los 2 s (como canica suelta, ver §4).
- **Colisiones decorativas (R13):** lo lanzado rebota y suena, pero no transmite impulso a los mecanismos (calzo, cajones, OFF, pestillo, botón). No se puede pisar: no sirve de apoyo para saltar. Cada mecanismo comprueba que el impacto venga de un proyectil disparado con el arco.
- **El arco no se lanza:** soltarlo lejos de la cadera lo deja caer, y vuelve al cinto a los 2 s.

## 2. Confort

| Medida | Por defecto | Opción |
|---|---|---|
| Viñeta al moverse y al saltar | Activada | Intensidad o desactivar |
| Giro | Por pasos de 30° | Suave |
| Salto asistido | Desactivado | Apuntas a una superficie autorizada a tu alcance y el salto sigue una parábola hasta ella. Valida el estado y los obstáculos, y nunca apunta a un punto que no se pueda alcanzar saltando |
| Postura | De pie | Sentado: ajusta la altura de los ojos a 1,65 m percibidos, sin elevarlos más |

Los saltos del recorrido son de 0,9 m percibidos (C02). Cambiar los saltos por un fundido sería un cambio de decisión: se plantea a Roi solo si la fase 0 demuestra que marean.

## 3. Caídas

Ver [cotas §7](03_cotas_y_mapa.md#7-puntos-seguros-superficies-y-caídas). Es caída aterrizar en una superficie no autorizada o bajar más de 6,5 cm entre la superficie de despegue y la de aterrizaje (no desde el punto más alto del salto). Hay un fundido de 0,5 s y se vuelve al último punto seguro conquistado. Pisar la franja limpia del robot en marcha hace que se gire, pite y se abalance (~0,4 s), y devuelve también al último punto seguro conquistado (normalmente PS5).

## 4. Rendimiento y estados

- **Proyectiles:** como máximo 24 visibles en la escena. Al pasar de ahí, el más antiguo se desvanece. Los que han tenido efecto en un puzle (los clavados en la goma, los cajones, el OFF o el pestillo) cumplen su función en el instante del impacto, y su desaparición no deshace nada.
- **Lluvia de clavos:** dura 2 s y se convierte en una montañita estática.
- **Excepciones al límite de 24 (R10):** el clavo-canica (en la mano, en vuelo, en el suelo o anclado) y la aguja con hilo nunca se reciclan mientras existan. Las dos canicas no desaparecen nunca del inventario (Codex Y03). Los proyectiles lanzados a mano sí cuentan.
- **Objetos fuera de alcance:** clip y goma vuelven a una posición accesible conservando su estado, sin copias. El **arco** vuelve al cinto a los 2 s (R16).

### 4.1 Recuperar recursos especiales (decisiones de Roi, 16 y 30/11/2026)

| Recurso | Qué pasa |
|---|---|
| **Clavo-canica** que falla el anclaje, se lanza a mano o se retira con "Recoger canicas" | **El clavo se descarta** (los clavos son ilimitados) y **vuelve la canica suelta** al cinto. Hay que fusionarla otra vez (1 s). Cada canica conserva su identidad: nunca hay más de dos |
| Clavo-canica soltado sin disparar, dentro del alcance | Sigue montado en el suelo y se puede volver a coger |
| Clavo-canica soltado sin disparar, **fuera de alcance** | Como si fallara: el clavo se descarta y vuelve la canica suelta al cinto a los 2 s (igual que en `05_fusion.md` §5.2) |
| **Aguja con hilo** (solo existe una a la vez y sigue unida al ovillo) | Si falla el ojal, cae o se lanza **cerca**, se vuelve a coger sin cortar el hilo. Si queda **fuera de alcance**, **el ovillo brilla** y ofrece **"Cortar hilo"** al apuntarlo y pulsar el gatillo (también está en el menú de muñeca; decisión de Roi, 30/11/2026): la aguja abandonada **desaparece** y vuelve a haber un cabo suelto en el ovillo para fusionar otra aguja (2 s). Mientras exista una aguja con hilo, el cabo no está disponible y no se puede crear otra (R17) |

### 4.2 Interrupciones (R14)

Abrir el menú o una ficha, perder el seguimiento de un mando o perder la sesión **interrumpe** cualquier acción en curso:
- La fusión se cancela y los objetos siguen como estaban.
- El proyectil tensado se desencaja sin disparar y vuelve a la mano.
- El tirón del hilo se suelta y el hilo queda colgando.
- Ningún recurso se pierde.

Al reanudar, las acciones exigen **entradas nuevas**: un grip que se soltó durante la interrupción nunca dispara.

## 5. Interfaz React

| Pantalla | Dónde | Contenido |
|---|---|---|
| Inicio | 2D | Título, comprobación de `immersive-vr`, **Entrar en VR** y opciones |
| Opciones | Inicio y menú de muñeca | Confort, modo zurdo, volumen |
| Menú de muñeca | VR (Y) | Libreta, "Recoger canicas" (solo antes del salto; bloqueado durante el fundido; cancela también las canicas en vuelo), "Cortar hilo" (solo mientras la aguja con hilo está fuera de alcance; también apuntando al ovillo), "Volver al último punto seguro", opciones, salir |
| Final | VR y 2D | Tiempo total y "Jugar otra vez" |
| Depuración | Solo en desarrollo | FPS, ir a una zona, ver colisionadores y puntos seguros |

**Estado:** un único almacén (Zustand) para los eventos discretos: zona, desbloqueos, puntos seguros, inventario y opciones. Las poses, las animaciones y el **progreso de la fusión** van en refs, uniformes y `useFrame`, no en el estado de React. Solo se publican eventos discretos, como "fusión completada" (R18).

**Reinicio y sesión (C18):**
- "Jugar otra vez" restablece de una vez el estado, el inventario, los anclajes, los mecanismos y la escala del jugador (12 cm).
- Si se pierde la sesión XR o el seguimiento: interrupción (§4.2) y pausa de la simulación. Al volver, el jugador aparece en el último punto seguro. Si ocurre durante el salto de canicas, ver [cotas §7.2](03_cotas_y_mapa.md#72-caídas-y-recuperación-r05-r06).
- El final ("vuelves a tu tamaño") es solo una animación de cámara. No cambia la escala guardada.
