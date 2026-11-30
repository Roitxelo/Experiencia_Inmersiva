# Segunda auditoría de coherencia y lógica · Flujo v2

**Proyecto:** Experiencia inmersiva (Meta Quest 3 · WebXR + React)  
**Documentos auditados:** `01_lista_errores.md`, `02_soluciones_por_pasos.md`, `03_cotas_y_mapa.md`, `04_controles_confort_interfaz.md`, `05_flujo_corregido.md` y `06_guia_objetos_corregida.md`.

---

## 1. Resumen ejecutivo

La versión 2 supone un avance muy sólido: resuelve por completo **21 de los 31 puntos** previos, unifica el vocabulario, integra la interfaz React y plantea una fase 0 realista antes de modelar. Todas tus decisiones bloqueadas se respetan en los documentos revisados. Sin embargo, las nuevas cotas de `03_cotas_y_mapa.md` y las correcciones espaciales han introducido **4 errores críticos nuevos** (cajonera constructivamente contradictoria con peldaños de 1,20 m percibidos, disparo al calzo de la regla en dirección contraria, y robot detenido que bloquea el pasillo hacia Z6) junto con 9 problemas moderados/menores. Conviene corregir estos puntos antes de pasar el diseño al plano con medidas.

---

## 2. Verificación E01–E31, réplica a valoraciones y comprobación numérica

### 2.1. Tabla de verificación E01–E31

| ID | ¿Resuelto? | Comentario (y réplica cuando aplica) |
| :--- | :---: | :--- |
| **E01** | **Parcialmente** | Fija cotas (0 / 25 / 49 cm) y separa subida y bajada, pero crea dos errores críticos nuevos en la cajonera: peldaños de 8 cm reales (1,20 m percibidos) y contradicción sobre qué módulo tiene cajones en la cara del robot (ver **G02** y **G03**). |
| **E02** | **Parcialmente** | *Réplica (era Real, no Parcial):* la v1 no daba medidas ni asa, por lo que era inmodelable. En v2 los números del cartón sí cuadran ($50\text{ cm}$ a $35^\circ$ sobresale $6,4\text{ cm}$), pero la solución del asa falla físicamente con una aguja de $4\text{ cm}$ atada por atrás (ver **G01**). |
| **E03** | **Sí** | *Réplica (era Real, no Parcial):* un clip doblado plásticamente pierde su elasticidad y el hilo no es elástico; el cambio a goma elástica decidido por Roi confirma que el fallo era real y lo resuelve por completo. |
| **E04** | **Parcialmente** | *Réplica (no era Malentendido):* pegar una esfera lisa de vidrio ($\sim 5\text{–}6\text{ g}$) detrás de un clavo ($\sim 1\text{ g}$) invierte el centro de masas y dificulta el apoyo. La muesca de chicle (`02` E04) salva la verosimilitud visual; es aceptable como licencia VR respetando tu decisión, pero no fue un malentendido físico. |
| **E05** | **Parcialmente** | El peso del jugador ($20\text{ g}$) y el equilibrio del botón ($150\text{ g}$ vs $200\text{ g}$) son muy buenos, pero quedan dos desajustes numéricos: botón de $30\text{ cm}$ llamado «tapa de alcantarilla» y plomada de $4\text{ cm}$ con masa de $200\text{ g}$ (ver **G05**). |
| **E06** | **Sí** | Bien resuelto: pestillo lateral elevado, toda la oscilación sobre el embudo, hilo no seleccionable antes de soltar y eliminación de cajón/carrete. |
| **E07** | **Sí** *(Fase 0)* | El cambio de munición pasa al botón X y libera los joysticks. Queda por especificar qué botón hace clic en el menú de muñeca y qué ocurre al pulsar X con una canica en el clavo (ver **G08**). |
| **E08** | **Sí** *(Fase 0)* | *Réplica:* acepto *Parcial* porque respeta tu decisión de teletransporte tardío. Viñeta, giro por pasos y saltos asistidos son el camino correcto, aunque los saltos verticales de $1,20\text{ m}$ percibidos (G02) siguen siendo el mayor foco de mareo a validar. |
| **E09** | **Parcialmente** | Fundido de $0,5\text{ s}$ y puntos seguros bien planteados, pero definir caídas por volumen de suelo genera conflicto en Z6/Z7 (ver **G11**), y llamar «paso normal» a caer $8\text{ cm}$ reales equivale a bajar $1,20\text{ m}$ percibidos (ver **G02**). |
| **E10** | **Sí** | *Réplica (no era Malentendido):* mi crítica señalaba la tensión con el principio de reutilización de `estructura_aprobada.md` y el coste técnico. Abaratarla en `02` (línea dibujada + retroceso de $30\text{ cm}$) hace viable tu decisión. |
| **E11** | **Parcialmente** | El pasillo del ancho del robot impide esquivarlo en marcha, pero introduce un bloqueo nuevo: al pararse *para siempre*, el robot sigue tapando físicamente el paso hacia Z6 (ver **G07**). |
| **E12** | **Sí** | Excelente solución: pegatina duplicada en la base de carga quieta, ficha fija a $1\text{ m}$ y hitbox ampliado. |
| **E13** | **Sí** | Muy buena pista ambiental: franja limpia en el polvo y ficha explícita en el charco si se perfora antes del OFF. |
| **E14** | **Sí** | *Réplica:* acepto *Parcial*. Bien aclarado como un único par de portales y ocultando «Recoger canicas» tras el salto. Queda una errata menor en el calendario de `05` (ver **G10**). |
| **E15** | **Parcialmente** | Orden libre y portal vertical bien resueltos, pero hay un error geométrico en la orientación de la diana («de pie y de cara al suelo») y `05`/`06` omiten el caso de disparar ambas canicas arriba (ver **G06** y **G12**). |
| **E16** | **Sí** | El ovillo pasa a Z1 con ficha progresiva y solo es combinable con el arco montado. |
| **E17** | **Sí** | Unificado correctamente a «proyectil» (aguja/clavo); desaparece «flecha». |
| **E18** | **Sí** | Unificado a solo aguja en `05` y `06`; el clavo rebota como pista. |
| **E19** | **Sí** | Coherente en `05` y `06`: entran al carcaj al agarrar el acerico y se disparan al montar el arco. |
| **E20** | **Sí** | Material fijo de Z6 en `05` y `06`, eliminado del calendario de desbloqueos. |
| **E21** | **Sí** | Ovillo, chicle y diana reubicados correctamente en la sección 3 de `06`. |
| **E22** | **Sí** | *Réplica:* de acuerdo con la valoración *Malentendido*; objetivo y estimación quedan bien diferenciados y con hito de medición en capa 2. |
| **E23** | **Sí** *(Fase 0)* | La fase 0 previa al mapa y el desarrollo en 4 capas entregables mitigan muy bien el riesgo de alcance. |
| **E24** | **Sí** | *Réplica (era Real, no Parcial):* la interfaz React es un requisito directo de la Prueba 3 del enunciado. Queda bien definida en `04` (§4). |
| **E25** | **No** *(Roi)* | Pendiente de que Roi reescriba `reto5_investigacion_guiada.md` con sus palabras. No bloquea el diseño. |
| **E26** | **Sí** | Aclarado en `05` (§10): definitivo en diseño y validado en fase 0. |
| **E27** | **Sí** | Renombrado a «Conseguir los clavos y aprender a usarlos». |
| **E28** | **No** *(Roi)* | Pendiente de confirmar con el profesor el idioma de entrega. |
| **E29** | **Parcialmente** | Marcado como corregido en `01`, pero no se adjuntó `MEMORIA.md` actualizado para verificarlo; comprobar antes del commit final. |
| **E30** | **Sí** | Consistente en 3 hilos en `05` y `06`. *(Nota: en la v1 auditada ambos archivos ya decían 3 hilos; la discrepancia venía de un borrador histórico).* |
| **E31** | **Sí** | Gran detección de Claude: cerrar Z0 elimina el atajo por el suelo. Solo requiere comprobar la línea de visión hacia la máquina desde $12\text{ cm}$ (ver **G13**). |

### 2.2. Comprobación numérica de `03_cotas_y_mapa.md`

* **Escala y peso del jugador:** $12\text{ cm} \times 15 = 1,80\text{ m}$. Al escalar por $1/15$, el volumen cae por $15^3 = 3375$. Para $70\text{ kg}$ humanos, $70\,000 / 3375 \approx 20,7\text{ g}$. **Correcto ($20\text{ g}$).**
* **Cartón ($50\text{ cm}$) sobre mesa baja ($25\text{ cm}$) a $35^\circ$:**
  * Inicio (sobresale $24\text{ cm}$): tramo bajo el borde $= 26\text{ cm}$; base a $\sqrt{26^2 - 25^2} \approx 7,1\text{ cm}$ de la mesa ($\theta \approx 74,1^\circ$). **Correcto.**
  * Rampa a $35^\circ$: longitud hasta el borde $= 25 / \sin(35^\circ) \approx 43,6\text{ cm}$; sobresale $50 - 43,6 = 6,4\text{ cm}$ (coincide con «unos 6 cm» de `02`); tope en el suelo a $25 / \tan(35^\circ) \approx 35,7\text{ cm}$. **Matemáticamente correcto**, pero genera un escalón superior de $6,4 \cdot \sin(35^\circ) \approx 3,7\text{ cm}$ reales ($55\text{ cm}$ percibidos) al entrar a la mesa.
* **Cajones de $8\text{ cm}$ ($25 \rightarrow 33 \rightarrow 41 \rightarrow 49\text{ cm}$):** $8\text{ cm} \times 15 = 1,20\text{ m}$ percibidos por escalón (dos tercios de la altura del jugador). Es excesivo para un salto repetitivo en VR y físicamente absurdo como «paso normal» al bajar (ver **G02**).
* **Mesa de trabajo ($90\text{ cm}$) y bandejita ($70\text{ cm}$):** $90\text{ cm} \times 15 = 13,5\text{ m}$ y $70\text{ cm} \times 15 = 10,5\text{ m}$. Escala realista de un banco de taller.
* **Plomada ($4\text{ cm}$, $200\text{ g}$) vs Botón ($150\text{ g}$):** una plomada cónica/cilíndrica de latón ($\rho \approx 8,5\text{ g/cm}^3$) de $4\text{ cm}$ de alto tiene un volumen de $\sim 7\text{–}12\text{ cm}^3$ y pesa **$60\text{–}100\text{ g}$**, no $200\text{ g}$ (una plomada de $200\text{ g}$ mide $6\text{–}8\text{ cm}$). Ver **G05**.
* **Botón de bata ($2\text{ cm}$):** $2\text{ cm} \times 15 = 30\text{ cm}$ (un plato llano grande, no una tapa de alcantarilla de $60\text{–}70\text{ cm}$). Ver **G05**.

---

## 3. Tabla de errores nuevos detectados en la versión 2

| ID | Archivo y apartado | Problema | Gravedad | Solución propuesta | ¿Requiere decisión de Roi? |
| :--- | :--- | :--- | :---: | :--- | :---: |
| **G01** | `02` E02, `05` Z1, `06` Cartón / Aguja con hilo | **Física del asa y la aguja:** una aguja de $4\text{ cm}$ atada por el ojo trasero se alinea con el hilo al tirar y sale limpia por un asa de caja (que además mide más de $4\text{ cm}$). Tampoco se define qué ocurre si el jugador suelta el hilo a mitad del tirón ni si el hilo desaparece tras bajar el cartón. | Moderado | Hacer que el blanco sea un ojal pequeño y que el hilo se ate al *centro* de la aguja (efecto pasador/toggle) para que se trabe al tirar. Indicar que si se suelta antes de los $30\text{ cm}$ el hilo queda colgando para retomarlo, y desaparece al completarse la rampa. | No |
| **G02** | `03` §2 y §4, `05` Z4–Z5, `06` Cajonera | **Peldaños de $1,20\text{ m}$ percibidos y fallo en el 3.er cajón:** $8\text{ cm}$ reales equivalen a saltar $1,20\text{ m}$ verticales tres veces seguidas en VR, y en la bajada obligan a bajar 6 escalones de $1,20\text{ m}$ (que `03` §4 llama «paso normal»). Además, situar el 3.er cajón en $49\text{ cm}$ (= techo de la cajonera) implica que no hay tapa superior sobre el cajón o que se camina sobre su borde fino. | **Crítico** | Bajar los cajones de subida a $5\text{–}6\text{ cm}$ reales ($75\text{–}90\text{ cm}$ percibidos, con el techo unos cm por encima o al ras mediante bandeja) y sustituir la bajada de 6 escalones gigantes por una rampa lateral (p. ej., un libro/carpeta inclinada) o escalones de $3\text{–}4\text{ cm}$ reales ($45\text{–}60\text{ cm}$ percibidos). | **Sí** *(afecta a la geometría de bajada y altura de los 3 cajones)* |
| **G03** | `03` §2, `06` Cajonera | **Contradicción constructiva de la cajonera:** `03` §2 afirma que el módulo inferior ($0\text{–}25\text{ cm}$) forma la repisa y «el de arriba ($25\text{–}49\text{ cm}$) tiene los cajones», pero acto seguido coloca 6 cajones abiertos bajando desde $49\text{ cm}$ hasta $0\text{ cm}$ por la cara del robot. Además, entre $25$ y $49\text{ cm}$ los cajones de ambas caras chocarían por dentro. | **Crítico** | Definir dos muebles espalda con espalda: una caja/peana de $25\text{ cm}$ con el módulo de 3 cajones encima (cara Z4) y, adosado por detrás mirando al pasillo, otro módulo o pila de libros/cajonera independiente que baja de $49\text{ cm}$ a $0\text{ cm}$. | No |
| **G04** | `03` §2–§3, `05` Z3, `06` Regla y goma | **Dirección imposible del disparo al calzo (Zona 3):** la regla está en la repisa inclinada *hacia el jugador*. Para frenarla, la goma de borrar debe ir *delante* de su base. Al disparar un clavo desde la mesa baja hacia la goma, el impacto empuja la goma *hacia la regla*, trabándola aún más en vez de liberarla. | **Crítico** | Colocar la goma de borrar en el *lateral* de un tope o ligeramente desplazada a un lado para que el golpe del clavo la empuje hacia atrás/afuera del canto de la regla, dejando libre su caída hacia el hueco. | No |
| **G05** | `03` §1, `05` Z0 y Z7, `06` Plomada | **Desajustes numéricos de escala y masa:** (a) botón de $2\text{ cm}$ ($30\text{ cm}$ percibidos) comparado con «tapa de alcantarilla» ($60\text{–}70\text{ cm}$); (b) plomada de $4\text{ cm}$ con masa declarada de $200\text{ g}$ (físicamente pesa $60\text{–}100\text{ g}$). | Menor | Cambiar la comparación del botón a «como un plato grande» y ajustar la plomada a $6\text{–}7\text{ cm}$ reales (o bien $4\text{ cm}$ / $100\text{ g}$ con botón de $80\text{ g}$). | No |
| **G06** | `03` §2, `05` Z6, `06` Diana de corcho | **Orientación contradictoria y ángulo rasante de la diana (Zona 6):** `05` y `06` describen la diana «de pie en el borde del tablero y de cara al suelo» (si está vertical, mira en horizontal, no al suelo). Desde la base de la mesa ($h=0$, bajo el borde a $90\text{ cm}$), el ángulo de tiro contra una diana vertical sería casi rasante. | Moderado | Inclinar la diana $\sim 45^\circ$ mirando hacia abajo/hacia Z6 (en un atril del borde) y asegurar en la planta que el jugador puede retroceder al menos $50\text{ cm}$ para disparar con buen ángulo. | No |
| **G07** | `03` §3, `05` Z5, `06` Robot | **Bloqueo físico al detener al robot y paso a Z6 sin abertura:** el robot ocupa todo el ancho del pasillo (`03` regla 4) y mide $9\text{ cm}$ de alto ($1,35\text{ m}$ percibidos). Al pararse *para siempre* en el charco, sigue bloqueando físicamente el pasillo. Además, en la planta de `03` §3 una doble línea cierra el paso entre el pasillo y Z6. | **Crítico** | Situar la entrada a Z6 en un lateral del pasillo (bloqueada por el robot mientras patrulla) y colocar la botella/charco *más allá* de esa entrada, al final del recorrido largo: al cortocircuitarse allí, el robot queda parado fuera del paso y libera el acceso a Z6. Abrir ese hueco en la planta de `03`. | No |
| **G08** | `04` §1 y §4, `05` Z6 | **Vacíos en controles y cambio de munición con canica:** (a) `04` §1 asigna el gatillo solo a «señalar con el rayo», sin definir qué botón hace clic/confirmar en el menú de muñeca; (b) no se define qué ocurre si el jugador pulsa **X** (cambiar munición) mientras sostiene un clavo con una canica pegada. | Moderado | Especificar que el **gatillo confirma/selecciona** en la interfaz y que pulsar **X** con una canica adherida devuelve la canica al cinto automáticamente (o bloquea el cambio hasta disparar/soltar). | No |
| **G09** | `05` Z0 vs `06` Resumen y §3 | **Objeto fantasma en Zona 0 («carrete vacío»):** `05` Z0 (paso 6) introduce un «carrete vacío» como primer blanco, pero no aparece en `06_guia_objetos_corregida.md` ni se indica si es obligatorio acertarle para avanzar. | Menor | Incorporar el carrete vacío en `06` (§1 y §3 con su ficha) y aclarar en `05` que es un blanco de práctica opcional. | No |
| **G10** | `05` §6 vs `05` §3.3, §7 y `06` Canicas | **Contradicción en el calendario de desbloqueos:** `05` §6 marca Canica 1 como «Final (recuperable)» y Canica 2 como «Final (recuperable hasta el salto)», cuando «Recoger canicas» desaparece tras el salto para ambas. | Menor | Cambiar la fila de Canica 1 en `05` §6 a «Final (recuperable hasta el salto)». | No |
| **G11** | `03` §4, `04` §4 | **Conflicto de volumen de caída en Z6/Z7:** el suelo bajo la mesa de trabajo es caminable en Z6 (PS6), pero `03` §4 lo lista como «zona de caída → PS7» si caes desde el tablero. Además, si el jugador regresa a Z6 por el portal y pulsa «Volver al último punto seguro», no queda claro si reaparece en PS7 o PS6. | Moderado | Detectar caídas por **desnivel de caída libre** ($> 10\text{ cm}$ reales) en lugar de usar un colisionador fijo en el suelo de Z6, y fijar que PS7 no se sobrescriba a PS6 al bajar voluntariamente por el portal. | No |
| **G12** | `05` Z6 y §7, `06` Canicas vs `02` E15 | **Caso omitido (dos canicas arriba):** `02` E15 contempla disparar ambas canicas arriba, pero `05` y `06` solo cubren «si las dos quedan abajo». Además, el aviso «Una tiene que quedar arriba» sería erróneo si ambas están ya en la diana. | Menor | Añadir ambos casos en `05` y `06` y unificar el mensaje a «Debe haber una canica abajo y otra arriba». | No |
| **G13** | `03` §2–§3, `05` §1 y Z0 | **Visibilidad dudosa de la máquina desde Zona 0:** con ojos a $12\text{ cm}$ dentro de un rincón cerrado y mirando hacia un tablero de $90\text{ cm}$ de altura con la mesa baja ($25\text{ cm}$) y cajonera ($49\text{ cm}$) por medio, el canto de la mesa de trabajo tapará la máquina salvo que sobresalga mucho. | Moderado | Especificar en `03` que la máquina tiene un elemento luminoso alto ($\ge 25\text{ cm}$ sobre el tablero) cerca del borde y que el cierre del rincón Z0 deja una línea de visión despejada hacia ella. | No |

---

## 4. Lista final de preguntas para Roi

1. **Altura de los cajones y bajada de la cajonera (G02):** manteniendo los **3 cajones de subida**, ¿prefieres bajar cada cajón a $5\text{–}6\text{ cm}$ reales ($75\text{–}90\text{ cm}$ percibidos) y sustituir los 6 escalones gigantes de bajada por una rampa lateral (un libro o regla apoyada) o por escalones más bajos de $3\text{–}4\text{ cm}$?
2. **Tareas externas pendientes (E23, E25, E28):** ¿tienes ya confirmación del modelo exacto de visor disponible en clase y de si la memoria e investigación guiada deben entregarse en gallego?
3. **Cierre de `MEMORIA.md` (E29):** ¿confirmas que el enlace al enunciado en `MEMORIA.md` ya está corregido antes de promover la v2 a `docs/3_diseno/`?