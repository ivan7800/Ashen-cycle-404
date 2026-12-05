# ASHEN CYCLE 404 — Premium Edition

Repositorio oficial de desarrollo. Objetivo: roguelite web original de fantasía oscura, publicado mediante GitHub Pages. No reutilizar código, arte, música ni marca de Loop Hero.

## Estado inicial

- Base v0.1.1 importada en main por el titular. Depth I v0.2.0: 29 cartas, 13 enemigos (incluidos cuatro jefes) y 12 talentos.
- 28/28 pruebas locales superadas; faltan confirmar CI, pruebas de navegador y despliegue. Fase 2 en progreso: clases y botín aún pendientes.
- `main` será la base estable; cambios incrementales, sin force push. No declarar GOLD sin pruebas reales.

## Fases y criterios de aceptación

| Fase | Entrega | Criterio de aceptación |
|---|---|---|
| 1 — Foundation | Motor y persistencia robustos, importación de la base | Regresiones de geometría y vida máxima, campaña completa, CI verde |
| 2 — Depth | Cartas, sinergias, enemigos, clases, botín y talentos adicionales | Cada regla nueva tiene pruebas, no rompe partidas previas ni bloquea la campaña |
| 3 — Art | Pixel art original, animaciones de combate y mundo, interfaz legible | Capturas verificadas en escritorio y móvil; sin recursos ausentes |
| 4 — Audio | Música original, ambiente y efectos diferenciados | Controles de volumen, silencio y pausa efectivos; pruebas de audio |
| 5 — Chronicle | Narrativa, eventos, encuentros, progresión y rejugabilidad | Campaña de inicio a final, eventos reproducibles y guardado consistente |
| 6 — Controls | Mando, teclado, ratón, táctil y opciones accesibles | Navegación sin bloqueos, prueba física de mando y móvil |
| 7 — Release | QA integral, PWA, rendimiento, documentación, licencia decidida por el titular y publicación | CI y Pages exitosos, aceptación humana; versión 1.0 solo tras superar los criterios |

## Normas

Preservar código y partidas válidas. Documentar cambios, pruebas realizadas y límites en CHANGELOG.md y QA.md. Usar código y recursos propios; no declarar ejecución de REA ni paridad comercial sin evidencias. No afirmar que Pages está publicado hasta verificarlo.
