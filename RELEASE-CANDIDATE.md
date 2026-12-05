# ASHEN CYCLE 404 — 1.0.0-rc.1

## Alcance y arquitectura

Aplicación estática web sin dependencias de ejecución externas. Motor determinista en `src/engine.js`, catálogos en `src/data.js`, persistencia local en `src/storage.js`, presentación en `src/ui.js`, partitura procedural en `src/audio.js`, narrativa en `src/chronicle.js`, entrada estándar en `src/controls.js`. Recursos originales bajo assets; service worker y manifiesto para PWA. El código no pretende copiar un producto de terceros.

## Evidencias previas

- 54 pruebas de Node y navegador Chromium con mando emulado, audio, guardado, restauración offline, viewport móvil, cuatro escenas de jefe y despliegue de v0.7.0: ejecución 47566250590.
- RC1: [ejecución 47566946776](https://github.com/ivan7800/Ashen-cycle-404/actions/runs/47566946776) del commit `4c3f537a4fd44394ea35bf666cd3e2b1342c8ed6`: 60/60 pruebas Node, Chromium correcto sin errores JS ni HTTP y Pages correcto. Cada clase obtuvo 10/10 victorias en el capítulo I; campaña simulada I, II, III, derrota y victoria en IV. Muestra automatizada, no tasas de éxito de jugadores.

## Aceptación manual antes de GOLD

- [ ] Completar los cuatro capítulos jugando de forma natural; verificar dificultad, estrategias y duración.
- [ ] Probar las cinco clases, los 12 recuerdos y las tres rutas de epílogo; verificar textos y recompensas.
- [ ] Escuchar los doce temas y efectos; comprobar volumen, silencio, transición, pausa y pestaña oculta.
- [ ] Revisar capturas del workflow visual-qa y presentación en pantalla real; comprobar legibilidad.
- [ ] Probar mando físico Xbox y DualShock/DualSense con mapeo estándar; teclado, ratón, táctil y opciones accesibles.
- [ ] Probar instalación PWA, exportar/importar y arranque offline en Windows y Linux reales; verificar Safari/iOS si se ofrece ese soporte.
- [ ] Confirmar decisión del titular sobre licencia de distribución; repositorio público no implica licencia abierta.
- [x] Confirmar workflow y Pages verdes del commit candidato (ejecución 47566946776).
- [ ] Verificar URL y versión en Opciones desde equipo de usuario.

## Limitaciones

Sin auditoría externa certificada, sin análisis dinámico con REA (no disponible), sin pruebas de hardware físico ni evaluación humana completa de equilibrio/arte/audio. No afirmar ausencia total de bugs. Las pruebas de controlador usan Gamepad API simulada. No se ha adoptado licencia en nombre del titular.


## Classic visual recovery — owner feedback
Restored RC1 camp, regional battle backgrounds, original four guardian sprites/atlases and card presentation from baseline 53dd862c7522eb9c9afd44f847c3f06b4f4adf17. Removed unapproved portrait/equipment illustrations from default rendering. Experimental assets preserved in repository/history and backup branch; not precached. Kept all functional additions: comparison of equipment stats, guardian cues, building level display, class preview, oath mode, 1,000-run audit and saves. No new premium art claimed; see ART-BIBLE.md.
- [ ] Owner accepts new premium vertical slice before broader artistic rollout.
