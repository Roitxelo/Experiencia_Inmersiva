# AGENTS.md · Aplicación (`app/`)

Instrucciones para cualquier agente que trabaje en `app/`. Antes, lee el [`AGENTS.md` de la raíz](../AGENTS.md): sus reglas (no inventar, Git, MEMORIA, estilo) valen también aquí. Este archivo solo añade lo propio de la aplicación.

## 1. Qué es

Experiencia VR para el navegador de las **Meta Quest 3**: WebXR con React Three Fiber y `@react-three/xr`. El diseño está en [`docs/3_diseno/`](../docs/3_diseno/README.md). Para programar, lee 01 → 04 → 05 → 07, con 03 a mano para las medidas.

**Pila:** Vite + TypeScript, React 19, `@react-three/fiber` 9, `@react-three/xr` 6, `@react-three/drei` y Zustand. Las versiones exactas son las de `package.json` y `package-lock.json`. Node 24 LTS (mínimo 22.12).

## 2. Comandos

> Sección de Codex: la rellena con los comandos reales cuando existan y la mantiene al día.

| Para qué | Comando |
|---|---|
| Instalar | `cd app && npm ci` |
| Desarrollo con HTTPS en la red local | `cd app && npm run dev` (puerto 5173, `--host 0.0.0.0`) |
| Compilar para la entrega | `cd app && npm run build` |
| Probar la compilación | `cd app && npm run preview` (puerto 4173) |
| Compilar para GitHub Pages | `cd app && npm run build:pages` (ruta `/Experiencia_Inmersiva/`) |

**Abrir en las Quest 3 (desarrollo):** Mac y gafas en la misma wifi → ejecutar `npm run dev` en `app/` → en el navegador de las gafas, `https://192.168.1.155:5173/?escena=minimo` (IP local del Mac comprobada el 30/11/2026; si cambia, usar la dirección `Network` que muestra Vite) → aceptar el aviso del certificado local generado por `@vitejs/plugin-basic-ssl` → "Entrar en VR".

**Demostración local de la compilación:** ejecutar `npm run build` y después `npm run preview` en `app/`. En las Quest 3, abrir la dirección `Network` que muestre Vite (HTTPS, puerto 4173; la IP puede cambiar), aceptar el certificado local y entrar en VR. Mac y gafas deben estar en la misma red con comunicación entre dispositivos. El servidor debe seguir abierto durante la prueba.

**Enlace de entrega:** `https://roitxelo.github.io/Experiencia_Inmersiva/`. GitHub Pages está habilitado con Actions; el primer despliegue terminó correctamente el 30/11/2026. El flujo compila `app/` con la ruta base del proyecto y publica solo `app/dist`. El HTML, JavaScript y CSS respondieron por HTTPS desde un Mac; Roi debe abrir también este enlace público en las Quest 3 antes de la entrega.

**Emulador en escritorio:** `@react-three/xr` 6 trae un emulador de visor y mandos en `localhost`. Sirve para depurar, no para medir: lo que se mide va en las Quest 3.

**Entornos de prueba:** escritorio, emulador y Quest 3 son entornos distintos. Al anotar un resultado, di siempre en cuál se obtuvo (plan común).

## 3. Estructura

Una carpeta por responsabilidad. Las carpetas que todavía no se usan no se crean vacías: se crean cuando llega su paso del plan, con este nombre y en este sitio.

```
app/
  AGENTS.md            este archivo
  package.json, vite.config.ts, tsconfig.json, index.html
  public/
    modelos/           .glb de los objetos y del taller        (paso 7)
    sonidos/                                                    (paso 7)
    texturas/                                                   (paso 7)
  src/
    main.tsx           arranque de React
    App.tsx            Canvas, almacén XR y elección de escena
    escenas/           una escena por archivo; se eligen con ?escena=<nombre>
    xr/                sesión inmersiva, rig del jugador, mandos y entrada
    estado/            almacén Zustand: solo eventos discretos
    sistemas/          selección y resalte, agarre, fusión, hápticos, operaciones con ID…
    datos/             datos puros: cotas.ts (cifras de 03), recetas.ts (05 §8.2), objetos.ts
    objetos/           un componente por objeto del diseño (Acerico, Clip, Goma…)
    bancos/            bancos de prueba de 07 §2                (paso 3)
    mapa/              taller en gris, superficies, colisionadores, puntos seguros (paso 5)
    zonas/             z0 … z7, una carpeta por zona con sus mecanismos (paso 6)
    interfaz/          Inicio, Opciones, MenuMuneca, Final, Depuracion
```

**Escenas:** `?escena=minimo` (paso 2), `?escena=banco-<prueba>` (paso 3), `?escena=taller` (paso 5 en adelante). Sin parámetro se abre la escena vigente del paso en curso. Así Roi puede abrir una prueba concreta en las gafas solo con la URL.

## 4. Quién escribe dónde

| Frente | Escribe en |
|---|---|
| Programación | `src/` salvo `src/mapa/`; configuración de la app (`package.json`, `vite.config.ts`…) |
| Mapa | `src/mapa/` y `src/datos/cotas.ts` (acordándolo con Programación) |
| Objetos 3D | `public/modelos/`, `public/sonidos/`, `public/texturas/` |

**Paso 2 (reparto aprobado por Roi el 30/11/2026):** Codex escribe y ejecuta el código en el Mac de Roi y rellena la sección 2 de este archivo; Claude guía, mantiene el resto de este archivo, revisa el código contra `07` §1, escribe la entrada de MEMORIA y prepara los commits; Roi prueba en las Quest 3 y hace los push. Dos agentes nunca editan el mismo archivo a la vez.

## 5. Reglas de código

- **Las de `07` §1 son obligatorias:** poses, progresos y animaciones en `useRef` y `useFrame`; a Zustand solo eventos discretos; operaciones diferidas con ID y versión del estado; mecanismos como máquinas de estados; impactos por barrido; hápticos como mucho cada 100 ms.
- **Unidades:** 1 unidad de la escena = 1 m percibido. El taller se modela a ×15 y el rig del jugador **no se escala** (03 §1). Las cifras salen de `src/datos/cotas.ts`, que copia las de 03 con su apartado en un comentario; nada de números sueltos en los componentes.
- **Nombres del diseño:** objetos, zonas y estados se llaman como en `docs/3_diseno/` (Acerico, Clip, Goma, Z0…). Nombres y comentarios en castellano.
- **Valores 🧪:** los valores que se miden en la fase 0 se ajustan con lo medido y se anotan como concreción del agente (AGENTS raíz §3.4).
- **Rendimiento en Quest 3:** geometría y materiales creados una vez; en cada fotograma solo cambian uniformes, visibilidad o transformaciones.
- No hay mecánicas, controles ni ayudas que no estén en el diseño. Lo que falte se consulta a Roi.

## 6. Paso 2: mínimo del enunciado

Alcance (plan común, paso 2; flujo §9):
- Pantalla de inicio 2D con comprobación de `immersive-vr` y botón **Entrar en VR** (04 §5).
- Escena `minimo` con los tres objetos de Z0: **acerico, goma elástica y clip**, en gris y con tamaños aproximados a su escala.
- **Selección con respuesta visual:** resalte al apuntar con el rayo y **agarre con el gatillo** de la mano que apunta; el objeto sigue esa mano mientras el gatillo está pulsado y cae al soltarlo. Roi cambió este control durante la prueba del 30/11/2026. La escena permite un objeto por mano y un alcance de agarre por rayo de 5 m. La documentación general de controles aún debe incorporar esta decisión antes de integrar Z0.
- Funciona con los dos mandos.

Fuera del paso 2 (llega en el 3 o después): caminar, saltar, fusión, arco, fichas de inspección, menú de muñeca, lanzar a mano.

Evidencias para dar el paso por cumplido: Roi abre la app en las Quest 3 por HTTPS, entra en VR, apunta y agarra los tres objetos con cada mando, y se guarda una captura o un vídeo del visor.
