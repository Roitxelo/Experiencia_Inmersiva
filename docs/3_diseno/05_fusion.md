# Mecánica de fusión

**Documentos del diseño:** [flujo](01_flujo.md) · [objetos](02_objetos.md) · [cotas y mapa](03_cotas_y_mapa.md) · [controles e interfaz](04_controles_e_interfaz.md) · [fusión](05_fusion.md) · [decisiones](06_decisiones.md) · [implementación y fase 0](07_implementacion_fase0.md) · [índice](README.md)

> **Estado:** **decidido por Roi el 30/11/2026** (ver [apartado 10](#10-decisiones-de-roi-30112026)). Las decisiones están aplicadas en el diseño: [flujo](01_flujo.md), [guía de objetos](02_objetos.md) y [controles](04_controles_e_interfaz.md).
> **Fecha:** 27/11/2026 (exploración) · 30/11/2026 (decisiones) · **Participan:** Roi (idea y decisiones) + Claude (investigación y opciones).

### Lo decidido, en breve

| | Decisión |
|---|---|
| Forma de fusionar | **Solo la opción A:** un objeto en cada mano, juntar y mantener, con anillo, brillo, chispas y vibración creciente. |
| Arco | **5.1.b:** clip cerrado + goma. La animación abre el clip y engancha la goma. Desaparece el gesto de abrir el clip a mano. |
| Clavo-canica | **5.2.a:** tocar el chicle con el clavo (toque simple) y después fusión del clavo con chicle + canica. |
| Aguja con hilo | **Nueva fusión (9.3):** aguja + cabo del hilo del ovillo. Obligatoria en el flujo (zona 1). |
| Duraciones | Arco **3 s** · aguja con hilo **2 s** · clavo-canica **2 s** la primera vez y **1 s** las siguientes. |
| Lanzar otros objetos | **Sí a 9.1** (lanzar a mano, sin resolver puzles) y **sí a 9.3** (la aguja con hilo como fusión). No se añaden más fusiones por ahora. |

Los apartados 2 a 9 conservan la exploración original con todas las opciones; las elegidas van marcadas con ✅.

## Índice

1. [La idea de Roi](#1-la-idea-de-roi)
2. [Cómo lo resuelven otros juegos VR](#2-cómo-lo-resuelven-otros-juegos-vr)
3. [Qué tomamos de cada uno](#3-qué-tomamos-de-cada-uno)
4. [Opciones para la fusión](#4-opciones-para-la-fusión)
5. [Aplicación a nuestras recetas](#5-aplicación-a-nuestras-recetas)
6. [Fusión frente a encajar el proyectil en el arco](#6-fusión-frente-a-encajar-el-proyectil-en-el-arco)
7. [Reglas de diseño y casos de fallo](#7-reglas-de-diseño-y-casos-de-fallo)
8. [Implementación en React Three Fiber + @react-three/xr](#8-implementación-en-react-three-fiber--react-threexr)
9. [Secundario: lanzar otros objetos](#9-secundario-lanzar-otros-objetos)
10. [Decisiones de Roi (30/11/2026)](#10-decisiones-de-roi-30112026)
11. [Fuentes](#11-fuentes)

---

## 1. La idea de Roi

Para crear objetos combinados, como el **arco** (clip + goma elástica) y el **clavo con canica** (clavo + canica pegada con chicle):

1. Agarras **un objeto con cada mano**.
2. **Juntas las manos** hasta que los objetos se tocan.
3. **Mantienes unos 3 segundos** mientras hay una pequeña animación o los objetos se resaltan.
4. Se **transforman** en el objeto resultante.

Debe sentirse parecido a encajar el proyectil en el arco: una mano sujeta y la otra se acerca con un gesto natural.

**Por qué funciona en nuestro juego:** convierte el crafteo en un gesto físico y no en un menú, refuerza el uso de las dos manos que enseña la zona 0 y da a los dos momentos clave (tener arco, poder teletransportarse) una pequeña "ceremonia" que el jugador recuerda.

---

## 2. Cómo lo resuelven otros juegos VR

| Juego | Qué hace | Lo que interesa para nosotros |
|---|---|---|
| **Half-Life: Alyx** (Valve) | Recargar es físico: se coge el cargador por encima del hombro y se mete en el arma. Las armas se mejoran en una estación (fabricador). Los "guantes de gravedad" tienen tres fases: resaltar, fijar el objetivo y confirmar con un gesto de tirón, cada una con un sonido propio. Los objetos clave tienen luces sutiles en lugar de contornos amarillos. | Las **zonas de encaje generosas** (no hace falta precisión milimétrica), la **confirmación por gesto** en lugar de botón y el **sonido distinto en cada fase**. |
| **The Lab · Longbow** (Valve) | Arco a dos manos: una sujeta el arco, la otra acerca la mano a la cuerda, agarra y tensa. La flecha aparece en la mano al acercarla a la cuerda. | El **encaje automático al acercar** la mano: sin pasos intermedios. |
| **In Death** | Una mano apunta, la otra tensa con el gatillo; se cambia de tipo de flecha con un botón (con un selector que ralentiza el tiempo). | El **cambio de munición con botón**, como nuestro X. |
| **Elven Assassin** | Arco muy arcade: la flecha está siempre lista al agarrar la cuerda, para disparar rápido contra oleadas. | Simplicidad máxima cuando el gesto se repite cientos de veces. |
| **Job Simulator** (Owlchemy Labs) | Todo se combina con física y sin confirmación: meter cosas en la batidora o apilar un sándwich da el resultado al momento. La clave es la "presencia de las manos": lo que parece cogible, se coge. | La combinación **instantánea** es satisfactoria para acciones repetidas o de juego libre. |
| **Green Hell VR** | Se combinan materiales acercando un objeto a otro y pulsando el gatillo; para construir, se colocan piezas en un "fantasma" del objeto final. | El **fantasma del resultado** como pista de qué se va a crear. |
| Tutoriales de arco en Unity (Kodeco, Unity Learn) | Encaje como máquina de estados: al tocar el arco, la flecha real desaparece y aparece una "flecha cargada" en el arco; al tensar, vibración creciente; al soltar, se dispara con fuerza proporcional. | El **patrón técnico**: cambiar el objeto real por uno "montado" al encajar, y vibración proporcional. |
| Meta, guía de objetos sujetos | Con dos manos, una manda (posición) y la otra solo aporta una acción. Si la segunda mano se aleja demasiado, se suelta o se muestra una mano fantasma. Unir objetos implica "pasar la propiedad" de uno a otro. | Definir **qué mano manda** y qué pasa si las manos se separan. |
| Guías de interfaz (Microsoft *dwell*, "mantener para confirmar") | Mantener una acción durante un tiempo con un anillo que se llena evita activaciones accidentales. Tiempos habituales: de 1 a 3 s. | El **anillo de progreso** y que 3 s ya es el máximo cómodo. |

*Nota:* los detalles de Alyx, Job Simulator, Green Hell VR, In Death y Meta proceden de las fuentes del apartado 11. Los de Longbow y Elven Assassin son descripciones generales de su forma de jugar y conviene verlos en un vídeo antes de copiar nada.

---

## 3. Qué tomamos de cada uno

1. **Acercar es intuitivo; mantener es intencional.** Los juegos usan encaje instantáneo para lo que se repite mucho (recargar, cargar flecha) y una espera o un gesto de confirmación para lo que es permanente o importante. La fusión es permanente, así que **mantener tiene sentido**; encajar el proyectil se repite cientos de veces, así que **debe ser instantáneo**.
2. **Tolerancia generosa.** Nadie exige que los objetos se toquen de verdad: hay una zona invisible algo más grande que el objeto.
3. **Tres señales a la vez:** visual (anillo o brillo), sonora (tono que sube) y háptica (vibración creciente en los dos mandos).
4. **Fases con sonido propio:** "se reconocen", "se están uniendo", "listo".
5. **Pista del resultado:** un fantasma o silueta del objeto final ayuda a entender qué va a pasar.

---

## 4. Opciones para la fusión

### Opción A · Fusión pura (la idea de Roi tal cual) — ✅ *elegida por Roi (única forma de fusionar)*

1. Con un objeto en cada mano, al acercarlos **a menos de 10 cm** (entre sus puntos de unión) y si son compatibles, ambos **brillan** y suena un "clic" suave.
2. Aparece un **anillo** entre las manos que se llena en **3 s**. La vibración sube poco a poco en los dos mandos y saltan chispitas.
3. Al completarse: destello, sonido de "listo", los dos objetos se encogen hacia el centro y **el resultado aparece en la mano principal** con un pequeño rebote.

- **A favor:** un único gesto para todas las recetas; fácil de enseñar ("junta y aguanta"); fácil de implementar.
- **En contra:** 3 s quietos con los brazos al frente es mucho si se repite (la canica se monta al menos dos veces).

### Opción B · Fusión con gesto final (estilo "encajar en el arco")

Igual que A pero más corta (**1,5–2 s**) y se termina con un **gesto propio de cada receta**: estirar, empujar o girar. El anillo se llena y queda "esperando" el gesto.

- **A favor:** cada receta se siente física y distinta; enseña gestos que luego se usan (estirar la goma = tensar el arco).
- **En contra:** un gesto más que enseñar y probar en el visor.

### Opción C · Fusión instantánea (estilo Job Simulator / Alyx)

Basta con tocar: encajan al momento con un "clac", vibración corta y destello.

- **A favor:** la más rápida; ideal para acciones repetidas.
- **En contra:** pierde el "momento" que busca Roi y aumenta las uniones accidentales.

### Opción D · Fusión sobre una superficie (alternativa de accesibilidad)

Un objeto se deja apoyado (en la mesa, en el costurero) y se acerca el otro con una sola mano; el resto funciona igual que A.

- **A favor:** sirve para jugar sentado, con una mano cansada o si se cae un mando.
- **En contra:** menos espectacular. Se propone **como alternativa**, no como forma principal.

### Recomendación original y decisión

La recomendación era A como regla común con duración según receta, y D como alternativa automática. **Roi eligió solo A** (sin B, C ni D) y fijó estas duraciones:

| Receta | Veces que se hace | Duración decidida |
|---|---|---|
| Clip + goma → arco | 1 (momento especial del tutorial) | **3 s** |
| Aguja + hilo del ovillo → aguja con hilo | 1 (zona 1) | **2 s** |
| Clavo con chicle + canica → clavo-canica | 2 o más (más si se usa "Recoger canicas") | **2 s** la primera vez, **1 s** las siguientes |

---

## 5. Aplicación a nuestras recetas

### 5.1 Arco: clip + goma elástica (zona 0)

En la v2, el montaje tenía **dos pasos**: abrir el clip tirando de sus puntas con las dos manos y, después, estirar la goma entre las puntas. Con la fusión hay tres caminos:

| Variante | Cómo queda | Comentario |
|---|---|---|
| **5.1.a Abrir el clip + fusión** | 1) Abres el clip con las dos manos (como ahora). 2) Clip abierto en una mano y goma en la otra: fusión de 3 s. Durante el anillo, la goma se estira sola y se engancha en las puntas. | Mantiene la decisión de la entrada 20. Dos gestos a dos manos seguidos, quizá repetitivo. |
| **5.1.b Solo fusión** ✅ *(elegida)* | Clip cerrado en una mano y goma en la otra: fusión de 3 s. La animación **abre el clip** y **engancha la goma**: el jugador ve cómo se forma el arco. | Un paso menos y menos riesgo técnico (el gesto de abrir el clip estaba pendiente de validar, E26). Sigue enseñando a usar las dos manos. Cambia una decisión de Roi, por eso es suya. |
| **5.1.c Fusión + gesto de estirar** (opción B) | Fusión de 1,5 s con la goma ya enganchada en una punta; para terminar, **separas las manos** y la goma se estira hasta la otra punta. | El gesto final es **el mismo que tensar el arco**: el tutorial enseña a disparar sin decirlo. Es la más "física". |

**Señales propuestas:** al acercarse, el contorno fantasma del arco aparece sobre el clip; durante el anillo, crujido metálico del clip y un "estirar" elástico que sube de tono; al terminar, un "tuing" de goma y vibración fuerte de 0,2 s en ambos mandos.

**Ficha del clip (si se elige la fusión):** *"Clip. Júntalo con la goma y mantén las manos unidas."*

### 5.2 Clavo + canica con chicle (zona 6)

La fusión es de **dos objetos**, pero aquí intervienen tres (clavo, chicle y canica). Opciones:

| Variante | Cómo queda | Comentario |
|---|---|---|
| **5.2.a Chicle por toque + fusión** ✅ *(elegida)* | 1) Tocas el paquete de chicles con el clavo: le queda una **bolita rosa en la cabeza** (toque simple, sin espera). 2) Clavo con chicle en una mano y canica en la otra: **fusión**. Durante el anillo, el chicle se estira y envuelve la canica. | Respeta que el chicle es material fijo de la zona (E20) y deja la fusión para lo importante. La bolita rosa deja claro el estado "clavo listo". |
| 5.2.b Dos fusiones | Clavo + chicle (fusión) y luego clavo con chicle + canica (fusión). | Coherente, pero dos esperas seguidas, repetidas por cada canica. |
| 5.2.c Fusión con el chicle "en medio" | Canica en una mano y clavo en la otra; la fusión solo funciona si juntas las manos **encima del paquete de chicles**. | Original, pero más difícil de explicar. |

**Cuidado con las manos:** para fusionar hacen falta las dos manos libres, así que el **arco tiene que estar en el cinto**. Luego se coge el arco y se encaja el clavo-canica como cualquier proyectil. La ficha del chicle puede decirlo: *"Chicle. Pégalo a la cabeza de un clavo y junta el clavo con una canica."*

**Al soltar el clavo-canica** sin dispararlo: si queda al alcance, se conserva montado. **Si falla el anclaje, se lanza a mano, cae fuera de alcance o se retira con "Recoger canicas", el clavo se descarta y vuelve la canica suelta al cinto**, y hay que fusionarla otra vez (1 s) (decisión de Roi, 30/11/2026).

### 5.3 Aguja con hilo: aguja + hilo del ovillo (zona 1) ✅ *(añadida por Roi el 30/11/2026)*

Sustituye al paso "atas el hilo por el centro de una aguja", que no tenía gesto definido.

1. El **ovillo** sigue fijo al pie del cartón; su **cabo suelto** se puede agarrar y se estira desde el ovillo.
2. Con el **arco montado** (y colgado en el cinto, porque hacen falta las dos manos): una mano saca una **aguja** del carcaj y la otra agarra el **cabo del hilo**.
3. Juntas las manos: **fusión de 2 s**. Durante el anillo, el hilo se enrolla y se anuda en el centro de la aguja.
4. Resultado: la **aguja con hilo** en la mano de la aguja, todavía unida al ovillo. Coges el arco, la encajas y disparas al ojal.

- **Sin arco:** el cabo se inspecciona pero no hay anillo (como antes: *"Atado a una aguja, podrías tirar de algo"* aparece solo con el arco montado).
- **Si falla, cae o se lanza (decisión de Roi, 30/11/2026):** si queda cerca, se vuelve a coger sin cortar el hilo. Si queda fuera de alcance, el ovillo brilla y "Cortar hilo" (apuntando al ovillo o en el menú de muñeca) la hace desaparecer y deja un cabo nuevo en el ovillo para fusionar otra. Solo existe una aguja con hilo a la vez.
- **Ficha del cabo (con arco):** *"Hilo del ovillo. Júntalo con una aguja y mantén las manos unidas."*

---

## 6. Fusión frente a encajar el proyectil en el arco

Roi plantea que la fusión se parezca al gesto de encajar el proyectil. Tienen el mismo **lenguaje** (una mano sujeta, la otra se acerca, zona de encaje, vibración), pero distinto **ritmo**:

| | Encajar proyectil en el arco | Fusión |
|---|---|---|
| Frecuencia | Decenas o cientos de veces | 3–4 veces en toda la partida |
| Espera | **Ninguna**: encaja al entrar en la zona | 1–3 s con anillo |
| Resultado | Temporal (se dispara) | Permanente (objeto nuevo) |
| Señal de encaje | "Clic" + vibración corta + el proyectil se alinea solo con la goma | Brillo + anillo + vibración creciente + destello |

**Cómo lo hacen los juegos de arco (resumen para nuestro arco):**
1. **Zona de encaje** generosa (unos 6–8 cm) alrededor del centro de la goma. Cuando la parte trasera del proyectil entra, este **se alinea solo** con el arco ("snap"), con un "clic" y un pulso corto.
2. Mientras mantienes el agarre, la distancia entre la mano y el arco es la **tensión**: la goma se deforma, la vibración y el sonido suben.
3. **Al soltar el agarre**, se dispara con fuerza proporcional a la tensión (ya está así en `04_controles_e_interfaz.md`).
4. **Variante arcade (Longbow / Elven Assassin):** el proyectil aparece solo al acercar la mano a la goma, sin ir al carcaj del hombro. Sería una simplificación posible si el carcaj resulta incómodo en la fase 0.

**Para no confundirlos:** el arco encaja proyectiles al instante; la fusión solo se activa con **parejas de una receta** (clip + goma, aguja + hilo del ovillo, clavo con chicle + canica). Como el arco nunca forma parte de una receta, no hay conflicto. La única excepción a cuidar es el clavo-canica: al acercarlo al arco **encaja como proyectil**, no se fusiona.

---

## 7. Reglas de diseño y casos de fallo

**Reglas**
1. **Solo parejas válidas.** Una pareja incompatible (aguja + clip) no muestra anillo: un pequeño temblor y un sonido "no encaja". Al inspeccionar, la ficha da la pista.
2. **No hace falta chocar los mandos.** El contacto se mide entre puntos virtuales de los objetos con margen de unos 10 cm, para que el jugador no golpee los mandos reales entre sí.
3. **Tolerancia a temblores.** Si las manos se separan durante menos de 0,3 s, no pasa nada. Si se separan más, el anillo **baja despacio** (no vuelve a cero de golpe), para que un fallo pequeño no castigue.
4. **No se puede cancelar a medias por error:** soltar el agarre de cualquiera de las dos manos cancela la fusión y los objetos siguen como estaban.
5. **Mano principal:** el resultado aparece en la mano que sostenía el objeto "base" (clip, aguja o clavo). En modo zurdo, igual.
6. **Sin menús:** todo el feedback está en los objetos y en las manos (encaja con la interfaz diegética del juego).
7. **Estados claros:** un objeto montado no se desmonta a mano. No se crean copias. Excepción decidida por Roi: al recuperar un clavo-canica vuelve la **canica suelta**.
8. **Cierre atómico:** al completarse, se consumen los dos objetos, el resultado aparece en la mano base y la otra mano queda vacía. Para volver a agarrar con ella hace falta pulsar de nuevo. El progreso pertenece a la pareja concreta: si cambia uno de los dos objetos, empieza de cero.
9. **Interrupción:** abrir el menú o una ficha, o perder el seguimiento, cancela la fusión sin perder objetos.

**Casos de fallo**

| Situación | Qué pasa |
|---|---|
| Juntas dos objetos que no combinan | Temblor y sonido de "no encaja"; sin anillo. |
| Separas las manos a mitad | El anillo baja despacio; si vuelves a juntarlas, sigue desde donde estaba. |
| Sueltas un objeto durante la fusión | Se cancela; el objeto cae y, si queda fuera de alcance, vuelve a su posición accesible. |
| Intentas fusionar con el arco en la mano | El arco no forma parte de ninguna receta; si acercas un proyectil, encaja como munición. |
| Juntas el clavo sin chicle con la canica (5.2.a) | No hay anillo; la canica tiembla y la ficha recuerda el chicle. |

---

## 8. Implementación en React Three Fiber + @react-three/xr

> Esquema orientativo para la fase 0. Las llamadas exactas de la librería (nombres de botones del mando, acceso al objeto del mando y vibración) **deben comprobarse en el visor**; las indicadas abajo son las habituales de `@react-three/xr` v6 y de la API WebXR Gamepad.

### 8.1 Piezas

| Pieza | Qué hace |
|---|---|
| **Tabla de recetas** | Datos puros: qué pareja da qué resultado, cuánto dura y qué condición necesita. |
| **Estado global** (por ejemplo, Zustand) | Qué objeto lleva cada mano y estado de cada instancia (por ejemplo, el clavo con chicle). Solo recibe eventos discretos: `fusionIniciada`, `fusionCancelada`, `fusionCompletada`. **El progreso no va aquí.** |
| **Sistema de agarre** | Ya necesario para el arco: al apretar el grip, coge el objeto agarrable más cercano y lo pega a la mano. |
| **`FusionSystem`** | Componente sin malla que en cada fotograma (`useFrame`) mide la distancia entre los puntos de unión de los dos objetos y actualiza el progreso. |
| **`FusionFX`** | Anillo, brillo, chispas y sonido, leyendo el progreso desde una ref (geometría creada de antemano; solo cambian uniformes). |
| **Hápticos** | Pulso en ambos mandos con intensidad según el progreso, como mucho cada 100 ms (no uno por fotograma). |

### 8.2 Recetas como datos

```ts
// recetas.ts
export type ObjetoId = 'clip' | 'goma' | 'arco' | 'aguja' | 'hilo' | 'agujaConHilo'
  | 'clavo' | 'canica' | 'clavoCanica'

export const RECETAS = [
  { a: 'clip',  b: 'goma',   resultado: 'arco',         duracion: () => 3,
    condicion: () => true },                                          // 5.1.b
  { a: 'aguja', b: 'hilo',   resultado: 'agujaConHilo', duracion: () => 2,
    condicion: (s) => s.tieneArco },                                  // 5.3
  { a: 'clavo', b: 'canica', resultado: 'clavoCanica',
    duracion: (s) => (s.clavoCanicasMontados === 0 ? 2 : 1),          // 2 s la primera, 1 s después
    condicion: (s, objA) => objA.tieneChicle },                       // 5.2.a: el chicle es de ESA instancia de clavo
] as const
```

### 8.3 Bucle de la fusión

```tsx
// FusionSystem.tsx (esquema orientativo; revisado tras Codex Y02 y Gemini H05)
const DIST_UNION = 0.10   // 10 cm entre puntos de unión
const GRACIA = 0.3        // s que se toleran separadas
const HAPTICO_MS = 100    // como mucho un pulso cada 100 ms

export function FusionSystem() {
  const izq = useXRInputSourceState('controller', 'left')
  const der = useXRInputSourceState('controller', 'right')
  const progreso = useRef(0)             // el progreso vive en refs, nunca en el store
  const fuera = useRef(0)
  const pareja = useRef<string | null>(null)
  const ultimoPulso = useRef(0)
  const a = useMemo(() => new Vector3(), []), b = useMemo(() => new Vector3(), [])

  useFrame((estado, dt) => {
    const s = useJuego.getState()        // lectura sin suscripción: no provoca renders
    const objI = s.instancias[s.manoIzq], objD = s.instancias[s.manoDer]
    // buscarReceta normaliza la pareja (da igual qué mano lleve cada objeto)
    // y devuelve objA = la instancia del primer objeto de la receta (p. ej. el clavo)
    const r = buscarReceta(objI, objD)   // { receta, objA, objB } o null
    const clave = r ? `${r.objA.id}+${r.objB.id}` : null

    if (clave !== pareja.current) {      // cambia la pareja: se reinician progreso y gracia
      if (pareja.current && progreso.current > 0) s.emitir('fusionCancelada')
      pareja.current = clave; progreso.current = 0; fuera.current = 0
    }
    if (!r || !r.receta.condicion(s, r.objA)) { progreso.current = 0; return }

    r.objA.ref.getWorldPosition(a)       // punto de unión de cada objeto
    r.objB.ref.getWorldPosition(b)
    const juntas = a.distanceTo(b) < DIST_UNION

    if (juntas && progreso.current === 0) s.emitir('fusionIniciada')
    fuera.current = juntas ? 0 : fuera.current + dt
    if (juntas) progreso.current += dt / r.receta.duracion(s)
    else if (fuera.current > GRACIA) progreso.current = Math.max(0, progreso.current - dt / 2)

    const ahora = estado.clock.elapsedTime * 1000
    if (juntas && ahora - ultimoPulso.current > HAPTICO_MS) {
      vibrar(izq, der, 0.1 + 0.5 * progreso.current); ultimoPulso.current = ahora
    }
    if (progreso.current >= 1) {         // cierre atómico (§7): una sola transición
      s.completarFusion(r.receta, r.objA.id, r.objB.id)   // emite 'fusionCompletada'
      vibrar(izq, der, 1, 200)
      progreso.current = 0; fuera.current = 0; pareja.current = null
    }
  })
  return null
}

function vibrar(izq, der, intensidad, ms = 50) {
  if (intensidad <= 0) return
  for (const m of [izq, der])
    m?.inputSource.gamepad?.hapticActuators?.[0]?.pulse?.(intensidad, ms)
}
```

`completarFusion` quita los dos objetos de las manos, pone el resultado en la mano principal, libera la otra mano (exige pulsar de nuevo), reinicia progreso y gracia, cambia el estado (por ejemplo, `tieneArco = true`) y lanza la animación final, todo en una sola transición.

> **Corrección de la revisión v3 (Codex X17, R18; esquema reescrito tras Codex Y02 y Gemini H05):** una versión anterior escribía el progreso en Zustand en cada fotograma, lo que provocaría renderizados de React continuos. Ahora, el **progreso y la gracia van en `useRef`**, y los efectos (anillo, brillo) lo leen en `useFrame` mediante refs o uniformes, con geometría creada de antemano. Al almacén solo llegan eventos discretos: `fusionIniciada`, `fusionCancelada` y `fusionCompletada`. Además, `tieneChicle` es una propiedad de la **instancia** del clavo, no del jugador (Gemini G06).

### 8.4 Efectos visuales y sonido

- **Anillo:** un `ringGeometry` cuyo ángulo (`thetaLength`) es `progreso × 2π`, colocado en el punto medio entre las manos y siempre mirando a la cámara (`<Billboard>` de `@react-three/drei`).
- **Brillo:** subir el `emissiveIntensity` de los materiales de los dos objetos con el progreso.
- **Chispas:** `<Sparkles>` de drei, con pocas partículas para no bajar los FPS de la Quest 3.
- **Final:** los dos objetos escalan a 0 hacia el centro en 0,25 s y el resultado aparece con un rebote de escala (1,2 → 1).
- **Sonido:** `<PositionalAudio>` con tres clips: "se reconocen", bucle que sube de tono con el progreso y "listo".

### 8.5 Encaje del proyectil (para compartir código)

El mismo patrón sirve: el arco tiene un punto de encaje en el centro de la goma; si el proyectil en la otra mano entra a menos de 6–8 cm, se cambia por un "proyectil montado" hijo del arco (como en el tutorial de Kodeco), con un pulso corto. La tensión es la distancia entre la mano y el arco, limitada a un máximo, y al soltar el grip se dispara.

### 8.6 Qué probar en la fase 0

1. Que `hapticActuators[0].pulse` vibra en el navegador de la Quest 3 y cuánto tarda.
2. Si 10 cm de distancia de unión es cómodo sin chocar los mandos.
3. Si 3 s se hacen largos (medir con 2 o 3 personas).
4. Que el anillo se ve bien a distancia de brazos sin molestar.

---

## 9. Secundario: lanzar otros objetos

Roi lo plantea como última consideración. Opciones de menor a mayor alcance:

| Opción | Qué sería | Riesgo |
|---|---|---|
| **9.1 Lanzar a mano** | Cualquier objeto pequeño agarrado se puede tirar con la velocidad de la mano (como en Alyx o Job Simulator, suavizando la velocidad de los últimos fotogramas). | Bajo si **no resuelve puzles**: solo empuja cosas ligeras, hace ruido o rueda. Si un clavo tirado a mano pulsara el botón OFF, sería un atajo. |
| **9.2 Munición de curiosidad** | Disparar con el arco otros objetos del taller (un botón de la bata, una cabeza de cerilla, un alfiler) solo por diversión, sin efecto en puzles. | Medio: más modelos y más casos de prueba. |
| **9.3 Munición nueva por fusión** | Usar la misma mecánica para crear munición especial. La **aguja con hilo** de la zona 1 ya es candidata natural: aguja + hilo del ovillo = fusión. | Medio: no añade objetos, pero cambia una interacción decidida (aguja con hilo de un solo uso). |
| **9.4 Disparar objetos del escenario** | Cargar en el arco objetos grandes (la goma de borrar...) para resolver puzles de otra forma. | Alto: abre atajos y obliga a revisar todo el flujo. |

**Recomendación original** (superada por las decisiones del apartado 10): dejarlo fuera del mínimo. Si sobra tiempo, **9.1 limitado a la zona 0** (para jugar mientras se aprende) y estudiar **9.3** con la aguja con hilo, porque reutiliza la fusión sin objetos nuevos.

---

## 10. Decisiones de Roi (30/11/2026)

1. **Base de la fusión:** solo la opción A (juntar y mantener).
2. **Arco:** 5.1.b, solo fusión (3 s).
3. **Clavo-canica:** 5.2.a, chicle por toque y después fusión (2 s la primera vez, 1 s las siguientes).
4. **Duraciones:** arco 3 s, aguja con hilo 2 s, clavo-canica 2 s y luego 1 s.
5. **Lanzar otros objetos:** sí a lanzar a mano (9.1), sin resolver puzles, y sí a la aguja con hilo como fusión (9.3).

**Recuperación (decisiones de Roi tras la revisión de la v3):** el clavo-canica recuperado vuelve como canica suelta. Para la aguja con hilo perdida existe "Cortar hilo", apuntando al ovillo o en el menú de muñeca. El arco solo se enfunda si se suelta cerca de la cadera.

Aplicado en la v3: [flujo](01_flujo.md), [guía](02_objetos.md) y [controles](04_controles_e_interfaz.md).

---

## 11. Fuentes

- Road to VR, *VR Design Unpacked: The Incredible Details of 'Half-Life: Alyx'*: https://www.roadtovr.com/these-details-make-half-life-alyx-unlike-any-other-vr-game-inside-xr-design/
- UploadVR, *Hands-on: In Death*: https://uploadvr.com/hands-on-in-death-is-a-promising-vr-roguelike-bow-shooter/
- Road to VR, *'Job Simulator' and the Magic of Hand Presence*: https://roadtovr.com/job-simulator-magic-hand-presence/
- Meta, *Developer Perspectives: Job Simulator*: https://developers.meta.com/horizon/blog/developer-perspectives-job-simulator
- UploadVR, *Green Hell VR guide*: https://www.uploadvr.com/sponsored-green-hell-vr-guide/
- Meta, *Object Interaction Part 2: Locomotion and Held Objects*: https://developers.meta.com/vr/blog/object-interaction-part-2-locomotion-and-held-objects/
- Kodeco, *Advanced VR Mechanics With Unity and the HTC Vive – Part 2* (arco y flecha): https://www.kodeco.com/579-advanced-vr-mechanics-with-unity-and-the-htc-vive-part-2
- Unity Learn, *Creating bow and arrow gameplay in VR* (curso retirado después de la consulta del 27/11/2026): https://learn.unity.com/course/creating-bow-and-arrow-gameplay-in-vr
- Microsoft, *Head-gaze and dwell*: https://learn.microsoft.com/en-us/windows/mixed-reality/design/gaze-and-dwell-head
- Meta, *Hands best practices*: https://developers.meta.com/horizon/design/hands-best-practices/
- pmndrs, *@react-three/xr: gamepad*: https://pmndrs.github.io/xr/docs/tutorials/gamepad (la página *all hooks*, consultada el 27/11/2026, ya no existe)
- pmndrs, *Handles*: https://pmndrs.github.io/xr/docs/handles/introduction
