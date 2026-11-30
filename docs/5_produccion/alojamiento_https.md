# Acceso HTTPS de la aplicación

**Decisión de Roi (30/11/2026):** GitHub Pages será el enlace estable de la entrega. Para la demostración en clase se podrá servir la compilación desde el Mac por la red local. El repositorio es público y Pages está configurado con **GitHub Actions**. Ninguna de las dos vías cambia las reglas del juego.

## Enlace de entrega

La dirección publicada es **`https://roitxelo.github.io/Experiencia_Inmersiva/`**. El flujo [`.github/workflows/publica-app.yml`](../../.github/workflows/publica-app.yml) se ejecuta al subir cambios a `main` o manualmente en GitHub Actions. Usa Node 24, instala las dependencias de `app/`, compila con `npm run build:pages` y publica **solo** `app/dist`. La ruta base `/Experiencia_Inmersiva/` es necesaria porque la página pertenece a un repositorio, no a la raíz del dominio.

El primer despliegue de `8bb8325` terminó con éxito el 30/11/2026 ([acción](https://github.com/Roitxelo/Experiencia_Inmersiva/actions/runs/46517259785)). La página, su JavaScript y su CSS respondieron con HTTP 200 por HTTPS desde un Mac. La prueba de **Entrar en VR** desde esta URL pública en las Quest 3 aún corresponde a Roi; la prueba en Quest ya realizada fue por la URL HTTPS local.

## Demostración local de la compilación

Desde la raíz del repositorio:

```bash
cd app
npm ci
npm run build
npm run preview
```

Vite muestra una dirección `Network` como `https://<IP-del-Mac>:4173/`. En las Quest 3 se abre esa dirección, con `?escena=minimo` mientras esta sea la escena vigente. Mac y gafas deben estar en la misma red y poder comunicarse entre sí. Se acepta el aviso del certificado local de `@vitejs/plugin-basic-ssl` y se entra en VR. El terminal, el Mac y la conexión deben permanecer activos durante la demostración. La IP puede cambiar; manda la dirección que muestre Vite ese día.

`npm run preview` sirve la compilación `dist` para la prueba local. No es el alojamiento público de producción. Si la red del aula impide la comunicación entre dispositivos, se usa otra red compartida que se haya ensayado previamente o el enlace de GitHub Pages.

## Comprobaciones y evidencia

- **Quest 3, red local de desarrollo:** Roi confirmó el 30/11/2026 que la escena mínima muestra acerico, goma y clip; el rayo los resalta y el gatillo permite sostener un objeto con cada mano y soltarlo. Esta prueba usó `npm run dev`, no la compilación `preview`.
- **Grabación del visor:** `com.oculus.browser-20261130-220541-0.mp4.zip`, guardada en `/Users/roibl/Downloads/`. Contiene un MP4 de 43,68 s. SHA-256 del ZIP: `1ca8c81fbba569b6fb1c314b0464a7c7a866c033175771c47032be32fbb009b8`. No se añade el ZIP al repositorio.
- **Mac, compilación local:** `npm run build` y `npm run build:pages` compilan. La segunda genera referencias a `/Experiencia_Inmersiva/assets/`; la primera, a `/assets/`.
- **GitHub:** Pages tiene seleccionada la fuente GitHub Actions. El primer despliegue terminó con éxito para `8bb8325`; URL pública y recursos cargan desde un Mac. La prueba de esa URL en Quest no se infiere de la prueba local.
