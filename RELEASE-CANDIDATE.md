# ASHEN CYCLE 404 — 1.0.0-rc.1

## Alcance y arquitectura

Aplicación estática web sin dependencias de ejecución externas. Motor determinista en `src/engine.js`, catálogos en `src/data.js`, persistencia local en `src/storage.js`, presentación en `src/ui.js`, partitura procedural en `src/audio.js`, narrativa en `src/chronicle.js`, entrada estándar en `src/controls.js`. Recursos originales bajo assets; service worker y manifiesto para PWA. El código no pretende copiar un producto de terceros.

## Evidencias previas

- 54 pruebas de Node y navegador Chromium con mando emulado, audio, guardado, restauración offline, viewport móvil, cuatro escenas de jefe y despliegue de v0.7.0: ejecución 47566250590.
- Pruebas de RC1: consultar la ejecución del commit actual; seis nuevas pruebas incluidas. Los resultados de la simulación de 50 expediciones se imprimen como Class balance sample. Muestra automatizada, no tasas de éxito de jugadores.

## Aceptación manual antes de GOLD

- [ ] Completar los cuatro capítulos jugando de forma natural; verificar dificultad, estrategias y duración.
- [ ] Probar las cinco clases, los 12 recuerdos y las tres rutas de epílogo; verificar textos y recompensas.
- [ ] Escuchar los doce temas y efectos; comprobar volumen, silencio, transición, pausa y pestaña oculta.
- [ ] Revisar capturas del workflow visual-qa y presentación en pantalla real; comprobar legibilidad.
- [ ] Probar mando físico Xbox y DualShock/DualSense con mapeo estándar; teclado, ratón, táctil y opciones accesibles.
- [ ] Probar instalación PWA, exportar/importar y arranque offline en Windows y Linux reales; verificar Safari/iOS si se ofrece ese soporte.
- [ ] Confirmar decisión del titular sobre licencia de distribución; repositorio público no implica licencia abierta.
- [ ] Confirmar workflow y Pages verdes del commit candidato; verificar URL y versión en Opciones.

## Limitaciones

Sin auditoría externa certificada, sin análisis dinámico con REA (no disponible), sin pruebas de hardware físico ni evaluación humana completa de equilibrio/arte/audio. No afirmar ausencia total de bugs. Las pruebas de controlador usan Gamepad API simulada. No se ha adoptado licencia en nombre del titular.
