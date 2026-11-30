# Guía de objetos

**Versión:** 3 · **congelada el 30/11/2026** · vigente. **Historial:** las versiones anteriores y las revisiones están en [`4_historico`](../4_historico/README.md).  
**Documentos del diseño:** [flujo](01_flujo.md) · [objetos](02_objetos.md) · [cotas y mapa](03_cotas_y_mapa.md) · [controles e interfaz](04_controles_e_interfaz.md) · [fusión](05_fusion.md) · [decisiones](06_decisiones.md) · [implementación y fase 0](07_implementacion_fase0.md) · [índice](README.md)

Escala, medidas y física en [cotas y mapa](03_cotas_y_mapa.md). Marcas: 👤 decisión de Roi. Las fusiones siguen las decisiones de Roi del 30/11/2026 en [fusión](05_fusion.md): un objeto en cada mano, juntar y mantener.

---

## 1. Resumen

| Objeto | Tipo | Zona | Se desbloquea | Lo llevas |
|---|---|---|---|---|
| Acerico y agujas | Munición | 0 | Al agarrar el acerico | Carcaj (ilimitadas) |
| Clip | Herramienta | 0 | Al empezar | Pasa a ser el arco |
| Goma elástica | Herramienta | 0 | Al empezar | Pasa a ser la cuerda |
| Arco | Herramienta | 0 | Fusión clip + goma (3 s) | Cinto |
| Aguja con hilo | Munición especial | 1 | Fusión aguja + hilo del ovillo (2 s, con arco) | Solo zona 1 |
| Clavos | Munición | 2 | Al caer la bolsa | Carcaj (ilimitados) |
| Canica 1 | Recurso | 5 | Al recogerla tras parar el robot | Cinto |
| Canica 2 | Recurso | 6 | Al recogerla tras cortar la bandejita | Cinto |
| Clavo-canica | Munición especial | 6 | Fusión clavo con chicle + canica (2 s; después 1 s) | En la mano o encajado en el arco; si se recupera, vuelve la canica suelta al cinto |
| Carrete vacío | Escenario (práctica) | 0 | — | — |
| Ovillo | Escenario (material fijo) | 1 | — | No |
| Cartón | Escenario | 1 | — | — |
| Bolsa de clavos | Escenario | 2 | — | — |
| Regla y goma de borrar | Escenario | 3 | — | — |
| Cajonera y pila de libros | Escenario | 4–5 | — | — |
| Robot y base de carga | Obstáculo | 5 | — | — |
| Botella y charco | Escenario | 5 | — | — |
| Chicle | Escenario (material fijo) | 6 | — | No |
| Diana de corcho | Escenario | 6 | — | — |
| Plomada y pestillo | Escenario | 7 | — | — |
| Máquina | Meta | 7 | — | — |

---

## 2. Objetos que llevas

### Acerico y agujas
- **Qué es:** un acerico lleno de agujas de coser. Cada aguja es como una jabalina corta.
- **Dónde está:** zona 0, junto al costurero.
- **Se desbloquea:** al agarrarlo, las agujas pasan al carcaj. Se disparan cuando tienes arco.
- **Uso:** **cortan** hilos y **perforan** plástico fino. No mueven cosas pesadas: se clavan o rebotan.
- **Ficha:** *"Aguja. Fina y afilada. Corta hilos y perfora materiales finos."*

### Clip, goma y arco
- **Qué son:** un clip grande caído del banco y una cinta elástica de mercería del costurero (7 cm sin tensar).
- **Dónde están:** zona 0, junto al costurero.
- **Montaje (fusión, 3 s):** el clip cerrado en una mano y la goma en la otra. Juntas las manos y mantienes: aparece el contorno del arco, el clip se abre solo y la goma se engancha en sus puntas, ya pretensada. El arco aparece en la mano del clip. Si separas las manos o sueltas uno, ver [reglas de fusión del flujo](01_flujo.md#36-fusión-decisión-de-roi-30112026).
- **Disparar:** una mano sujeta el arco. Con la otra acercas un proyectil a la goma, que encaja solo; tensas y sueltas el agarre.
- **Fichas:** clip: *"Clip. Júntalo con la goma y mantén las manos unidas."* · goma: *"Goma elástica. Júntala con el clip y mantén las manos unidas."* · arco: *"Arco. Dispara lo que lleves en el carcaj."*
- **Si fallas:** clip y goma, si caen fuera de alcance, vuelven a su sitio sin duplicarse, y se pueden lanzar a mano sin efecto en ningún puzle. **El arco** se enfunda solo si lo sueltas cerca de la cadera (decisión de Roi). Soltado en otro sitio cae, no se lanza, y vuelve al cinto a los 2 s.

### Aguja con hilo
- **Qué es:** una aguja con el hilo del ovillo atado **por el centro**. Funciona como un pasador.
- **Cuándo:** zona 1, con el arco montado.
- **Montaje (fusión, 2 s):** con el arco colgado, una mano saca una aguja del carcaj y la otra agarra el **cabo suelto** del ovillo. Juntas las manos y mantienes: el hilo se anuda en el centro de la aguja, que queda unida al ovillo.
- **Uso:** la disparas al **ojal** del cartón. Al tensarse el hilo, gira y se traba de través. Después **agarras el hilo y tiras** con un gesto firme (umbral de gesto, sin física de cuerda).
- **Ficha:** *"Aguja con hilo. Pásala por un ojal y tira."*
- **Una sola a la vez:** mientras exista, el ovillo no ofrece otro cabo. No cuenta para el límite de 24 proyectiles.
- **Si fallas o la lanzas (decisión de Roi):** si queda **cerca**, la vuelves a coger sin cortar el hilo. Si queda **fuera de alcance**, el ovillo brilla y "Cortar hilo" (apuntando al ovillo con el gatillo, o en el menú de muñeca) la hace desaparecer y deja un cabo nuevo en el ovillo para fusionar otra aguja (2 s). Si sueltas el hilo durante el tirón, queda colgando para retomarlo. Al formarse la rampa, desaparece.

### Clavos
- **Qué son:** clavos de la bolsa, como estacas.
- **Se desbloquean:** al cortar los 3 hilos (cada corte se conserva). Con **X** se elige aguja o clavo.
- **Uso:** **pulsan y empujan** al dispararlos con el arco: el calzo de la regla (de lado), los cajones, el OFF del robot y el pestillo. Rebotan en la botella. No activan el botón final: es un impacto breve. Lanzados a mano no tienen efecto en ningún mecanismo (igual que las agujas).
- **Ficha:** *"Clavo. Grueso y pesado. Golpea, pulsa y empuja."*

### Canicas y clavo-canica
- **Qué son:** dos canicas enlazadas del inventor, cada una como un balón.
- **Dónde están:** la canica 1 sale del robot al pararse (zona 5). La canica 2 está en la bandejita colgada bajo el canto de la mesa (zona 6) y cae a una esponja al cortar su hilo.
- **Se desbloquean:** al **recogerlas**.
- **Montaje (toque + fusión):** con el arco colgado, tocas el paquete de chicles con un clavo y le queda una bolita rosa en la cabeza. Con la otra mano coges una canica del cinto, juntas las manos y mantienes **2 s** la primera vez y **1 s** las siguientes: el chicle envuelve la canica. El clavo-canica aparece en la mano del clavo, se encaja como cualquier proyectil y vuela como **un solo objeto** (licencia de juego). Si lo sueltas sin dispararlo, sigue montado.
- **Uso:** uno a la **pata de madera** de la mesa y otro a la **diana**, en cualquier orden. Con los dos se enlazan y caminas hacia el disco de la pata.
- **Ficha:** *"Canicas enlazadas. Junta una con un clavo con chicle y dispáralas a una pata de la mesa y a la diana de arriba. Con una abajo y otra arriba, se abre un paso."*
- **Dónde se anclan:** abajo, en **cualquier punto de una pata** hasta 1,8 m percibidos (la pata se resalta al apuntarla con un clavo-canica), y el disco aparece apoyado en el suelo bajo el impacto. Arriba, en toda la cara de la diana.
- **Si fallas (decisión de Roi):** si un clavo-canica no se ancla, se lanza a mano o se retira con "Recoger canicas", **el clavo se descarta y vuelve la canica suelta** al cinto (a los 2 s si cayó). Hay que fusionarla otra vez (1 s). Si se suelta sin disparar y queda al alcance, sigue montado. Si quedan en el mismo nivel: *"Necesitas una canica en la pata y otra en la diana."* "Recoger canicas" cancela también las que están en vuelo, y nunca hay más de dos canicas. El salto guarda PS7 y después apaga el portal. Si se interrumpe antes, vuelves a PS6 con el enlace intacto.

---

## 3. Objetos del escenario

### Carrete vacío
- **Zona 0.** Blanco de práctica opcional. Ficha: *"Carrete vacío. Prueba aquí tu primer disparo."*

### Ovillo
- **Zona 1**, al pie del cartón. No se transporta.
- **Cabo suelto:** se puede agarrar y estirar desde el ovillo para fusionarlo con una aguja (solo con el arco montado).
- **Ficha:** *"Ovillo de hilo. Largo y resistente."* Con el arco montado, añade: *"Atado a una aguja, podrías tirar de algo. Junta su cabo con una aguja y mantén las manos unidas."*

### Cartón
- **Zona 1.** 50 cm, casi vertical contra la mesa baja, y sobresale por encima. Lleva un **ojal** en la base.
- **Solución:** aguja con hilo al ojal y tirar: la base desliza hasta un tope y queda a 35°. Arriba se baja un pequeño peldaño al tablero.
- **Ficha:** *"Cartón. Demasiado empinado para subir. Tiene un ojal abajo."*

### Bolsa de clavos
- **Zona 2.** Cuelga de **3 hilos deshilachados**. Ficha: *"Bolsa de clavos. Solo la sujetan tres hilos gastados."*

### Regla y goma de borrar
- **Zona 3.** Regla de pie en la repisa, al otro lado de un hueco de 20 cm, inclinada hacia ti y frenada por un **calzo de goma de borrar que asoma por su costado**.
- **Solución:** desde la esquina de la mesa baja, un **clavo al costado de la goma** la saca de lado. La regla cae y forma el puente. Una aguja se clava sin moverla.
- **Fichas:** goma: *"Goma de borrar. Frena la regla. Demasiado pesada para una aguja; quizá se pueda sacar de lado."* · regla: *"Regla de madera. Si cayera, llegaría hasta aquí."*
- **Si fallas:** si el clavo da en la regla o de frente en la goma, la regla solo tiembla y el costado de la goma brilla un instante como pista.

### Cajonera de tornillería y pila de libros
- **Zona 4.** Un módulo bajo cuyo techo es la **repisa** y, encima, tres **cajones de presión** en columnas escalonadas en la cara de la mesa baja. Cada cajón abierto saca una tapa que es un peldaño de 0,9 m percibidos.
- **Bajada:** una **pila de libros** escalonada, adosada a la cara del pasillo, baja de lo alto al suelo en peldaños del mismo tamaño.
- **Ficha (cajón):** *"Cajón de presión. Se abre al empujarlo."*

### Robot aspirador y base de carga
- **Zona 5.** Patrulla un pasillo de su mismo ancho, yendo y viniendo alrededor de la abertura a Z6 (B); A, al pie de la pila de libros, queda fuera de su alcance. No se puede rodear ni saltar. Deja una franja limpia. Su base de carga, quieta, lleva la pegatina.
- **Solución:** clavo al **OFF** (modo descontrolado, recorrido alargado hasta la botella) → aguja a la botella → charco → cortocircuito **más allá de la abertura**, que queda libre. La canica 1 sale despedida **hacia la abertura**, al alcance del jugador. El charco se puede pisar.
- **No se puede colar nadie:** pisar su franja limpia mientras funciona (en cualquier modo) hace que se gire, pite con luz roja y se abalance; se vuelve a lo alto de la cajonera.
- **Ficha:** *"Robot aspirador. Botón OFF arriba. ¡No usar sobre superficies mojadas!"*
- **Si fallas:** si te toca en marcha, vuelves al último punto seguro conquistado (lo alto de la cajonera).

### Botella y charco
- **Zona 5.** Botellín en una balda sobre C, con un punto frágil. Solo la perfora una aguja.
- **Fichas:** botella: *"Botella de plástico. Su pared es fina por un lado."* · charco: *"El recorrido normal no llega al charco; en el modo descontrolado sí."*

### Chicle
- **Zona 6.** Paquete abierto junto a una pata. Es fijo. Se toca con un clavo y le deja una bolita rosa en la cabeza. Ficha: *"Chicle. Pégalo a la cabeza de un clavo y junta el clavo con una canica."* La bolita pertenece a **ese** clavo: si lo sueltas, lo disparas o lo lanzas sin fusionar, se va con él, y el siguiente clavo del carcaj sale sin chicle.

### Diana de corcho
- **Zona 6.** En un **atril inclinado 45°** en el borde del tablero, mirando a la base de la mesa. Ficha: *"Diana de corcho. Un clavo se queda bien clavado aquí."*

### Plomada y pestillo
- **Zona 7.** Plomada de latón de 6 cm y 200 g, colgada de un hilo del brazo de un flexo. Un **pestillo** la retiene levantada a un lado.
- **Solución:** clavo al pestillo → oscila despacio sobre la bandeja → aguja al hilo. Cae siempre dentro, rueda al centro y pulsa con su peso.
- **Fichas:** plomada: *"Plomada. Pesa diez veces más que tú."* · pestillo: *"Pestillo. Retiene la plomada."*
- **Al caer:** entra siempre en la bandeja y un asentamiento controlado la deja quieta sobre el pulsador el segundo que hace falta (aprobado por Roi).
- **Si fallas:** antes del pestillo, el hilo no se corta. Si fallas el hilo, sigue oscilando.

### La máquina
- **Zona 7.** Pulsador de seta en el centro de una bandeja en embudo de 4,5 m percibidos. Su **antena luminosa** se ve desde todo el recorrido.
- **Ficha:** *"Máquina de tamaño. Botón de seguridad: necesita un peso de 150 g apoyado un segundo."*
- **Si lo empujas o le disparas:** *"No basta: hace falta algo pesado que se quede encima."*
- **Al activarse:** destello blanco, el taller encoge y recuperas tu tamaño. **Fin.**
