# Notas de implementación y pruebas de la fase 0

**Documentos del diseño:** [flujo](01_flujo.md) · [objetos](02_objetos.md) · [cotas y mapa](03_cotas_y_mapa.md) · [controles e interfaz](04_controles_e_interfaz.md) · [fusión](05_fusion.md) · [decisiones](06_decisiones.md) · [implementación y fase 0](07_implementacion_fase0.md) · [índice](README.md)

**Versión:** 3 (congelada el 30/11/2026) · **Para:** quien programe el prototipo en React Three Fiber + `@react-three/xr` y lo pruebe en las Meta Quest 3.

Este documento no cambia el diseño. Reúne las instrucciones técnicas que salieron de las revisiones de Codex (sobre todo, el informe de la ronda 3, Y04–Y12) para que **no estén mezcladas con el flujo**. Cada regla de juego está en el documento de diseño correspondiente; aquí solo se explica cómo programarla sin errores y qué hay que medir en el visor.

---

## 1. Reglas de programación

### 1.1 Estado y renderizado
- El progreso de la fusión, las poses y las animaciones viven en `useRef` y se leen en `useFrame`. Al almacén global (Zustand) solo llegan **eventos discretos** (fusión iniciada/cancelada/completada, cajón abierto, robot parado, PS guardado...). Ver el esquema de la fusión.
- Los efectos visuales (anillo, brillo) se crean una vez y solo cambian uniformes o visibilidad: no se reconstruye geometría cada fotograma.
- Hápticos: como mucho un pulso cada 100 ms. Se cancelan al interrumpir.

### 1.2 Operaciones con identificador (Codex Y04, Y05)
Cada operación que termina más tarde lleva un **ID de operación** y la **versión del estado** del objeto con la que se programó. Por ejemplo: el retorno del arco a los 2 s, la vuelta de una canica al cinto, un impacto en vuelo, el tirón del hilo.
- Al vencer, la operación comprueba que el objeto sigue en el mismo estado. Si no lo está, no hace nada.
- Se cancelan al agarrar, fusionar, recuperar ("Recoger canicas"), cortar el hilo, reaparecer en un punto seguro o completar el salto.
- Ejemplos:
  - Si el jugador vuelve a coger el arco antes de los 2 s, el retorno se cancela y el arco no desaparece de la mano.
  - Si recoge una canica a mano mientras tiene una vuelta pendiente, esa vuelta no la duplica.
- **Cortar hilo** es atómico. Cancela el vuelo, el anclaje y el tirón de la aguja abandonada, la elimina, limpia sus referencias y solo entonces ofrece un cabo nuevo. La opción desaparece al terminar Z1.

### 1.3 Mecanismos como máquinas de estados (Codex Y07)
Cartón, regla, cajones, robot, botella, bandejita, plomada y botón final tienen cada uno una máquina de estados explícita (por ejemplo: `cerrado → abriéndose → abierto`).
- Un punto seguro **solo se guarda con apoyo estable**, nunca sobre una tapa que aún se mueve.
- Si se interrumpe la sesión a mitad de una animación, al volver la animación termina (transición atómica) sin repetir sus efectos.
- La activación final (botón de la máquina) es **idempotente**: no puede dispararse dos veces.

### 1.4 Parada del robot (Codex Y08)
El robot se para cuando **su centro** llega a +4,8 m (sus ruedas pisan el charco), no al primer contacto de su carcasa con el charco. Si se usara el contacto de la carcasa, se pararía hacia +2,25 y volvería a tapar la abertura.

### 1.5 Impactos de proyectiles rápidos (Codex Y09)
A 25 m/s y 72 Hz, un proyectil avanza ~0,35 m por fotograma, más que el grosor de un hilo.
- Los impactos se detectan con un **barrido** entre la posición anterior y la actual (raycast o *shape cast* con el radio del proyectil), o con CCD medido.
- Solo cuenta el **primer impacto válido**: origen arco, tipo de proyectil correcto y mecanismo en un estado que lo acepte.

### 1.6 Fusión (Codex Y02)
- La pareja se normaliza, así que da igual qué mano lleve cada objeto.
- La condición de la receta recibe la **instancia del clavo** (el chicle es suyo).
- Cambiar de pareja reinicia el progreso y la gracia.
- El cierre es atómico: la mano liberada exige pulsar de nuevo.

---

## 2. Qué hay que medir en las Quest 3

| Prueba | Qué se decide |
|---|---|
| Salto: 1 m de altura y alcance de 1,19 m al subir 0,9 m | Si los saltos entre cajones son cómodos |
| Bajada por la pila de libros (7 peldaños de 0,91 m) con viñeta | Si resulta brusca. Si lo es: libros más finos o una carpeta como rampa (Gemini H07) |
| Velocidad del proyectil (8–25 m/s) y tiro a la diana (≥ 16,1 m/s, diseño con ~18) | Tensado necesario y ventana de apuntado |
| Fusión: distancia de 10 cm, duraciones de 3/2/2+1 s y hápticos | Si los tiempos con dos manos son cómodos |
| Enfundar el arco en la cadera y silueta de la primera vez | Si se descubre sin explicación |
| Lanzar a mano: umbral de velocidad | Que no se lance sin querer |
| Reacción del robot al pisar su franja (~0,4 s) | Que se entienda por qué se vuelve a PS5 |
| `hapticActuators[0].pulse` en el navegador de la Quest | Que funcione y con qué retardo |
| CPU/GPU con el taller completo, 24 proyectiles y partículas | Fotogramas estables (72 Hz) |

## 3. Casos de prueba mínimos (Codex, ronda 3)

1. Caminar hacia la abertura con el robot en cada extremo de su patrulla, en los dos modos.
2. Volver a coger el arco antes de que pasen los 2 s.
3. Recuperar una canica durante su vuelo y durante una devolución pendiente.
4. Fusionar el clavo con chicle llevándolo en cada una de las manos.
5. Cambiar de pareja durante la gracia de la fusión.
6. Cortar el hilo con la aguja en vuelo, desde el ovillo y desde el menú.
7. Perder la sesión antes y después de guardar PS7 en el salto.
8. Interrumpir la apertura de un cajón y el asentamiento de la plomada.
9. Disparar a los hilos con fotogramas de duración variable.
10. Saltar entre cajones comprobando que la cabeza no choca con nada (regla de 2,9 m libres).
