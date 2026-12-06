# QA actual · Grimdark Definitive RC8

- Base inspeccionada: `d2b309a49d6c332b864c7a2bd819aeac5c3f4b02`. PR #17/#19 abiertas al inspeccionar; cambios recuperados selectivamente. Copia de seguridad remota creada antes de editar.
- 123 pruebas Node locales. Se conservan las regresiones anteriores; se actualizan únicamente las expectativas de catálogo/caché que aumentan con el contenido.
- Suite HTTP Chromium: campamento, marchar, colocar, descartar, batalla, equipo, mandos simulados, audio Web Audio, foco, persistencia, PWA offline, cuatro guardianes y tres finales originales. Sin errores JS ni HTTP en los recorridos instrumentados.
- Matriz local: Chromium y Firefox, ocho resoluciones × tres escalas CSS = 48 combinaciones. Mano de diez cartas, inventario de doce objetos, oclusión, geometría, pestañas, redimensionado, corrupción, reliquias, tres adversarios, cuatro guardianes y los dos nuevos epílogos. Las escalas equivalen al viewport CSS del zoom de navegador; no se ha pulsado Ctrl+plus en un navegador físico.
- WebKit no puede arrancar localmente por bibliotecas antiguas ausentes. Quality instala sus dependencias en Ubuntu 24.04 y exige los tres navegadores: no se configura esa excepción en CI.
- 10.000 expediciones deterministas: 7.457 victorias, 2.543 muertes, cero estados inválidos y cero timeouts; 80.900 ms en este entorno. Cinco clases, cuatro capítulos, distintas políticas y progresión sintética; no son 10.000 partidas humanas.
- 1.000 expediciones adicionales: Fractura 359 victorias/141 muertes; ciclo sin fin 172 retiradas/328 muertes; cero inválidos/timeouts, 17.296 ms. La política del ciclo sin fin programa retirada a partir de la vuelta diez.
- Medición sintética de 80 acciones de velocidad con render y guardado: Chromium mediana 13,8 ms / P95 24,3 ms; Firefox 18 / 21 ms. Mide el manejador completo en este entorno, no FPS, GPU física ni fluidez real a 144 Hz.
- Guardado RC6.1 real de motor en combate importado y continuado sin migración; nueva copia previa a RC8, pruebas de contaminación de prototipos, datos inválidos, identificadores duplicados y límite del asignador.
- Se preservan exactamente los 203 PNG del catálogo. Capturas inspeccionadas de tablero avanzado y guardián; la recuperación rasterizada no constituye aprobación artística del propietario.

Evidencia: [matriz](docs/ACCEPTANCE-MATRIX.md), [datos](docs/qa/), [informe JSON](QA-REPORT.json). Las ejecuciones remotas generan además el artefacto `visual-qa`; consultar el resultado del commit publicado antes de afirmar CI o Pages correctos.

Quedan: aceptación artística, escucha humana, partida completa, mandos/Steam Deck físicos, GPU integrada/8 GB, accesibilidad manual y ampliaciones de contenido de la matriz. RC8 no es GOLD.

La primera ejecución remota `47700881680` superó Node y todo el smoke Chromium, pero WebKit detectó desbordamiento tras redimensionar a 1280×720. Se corrige observando también el tamaño real de mano, controles, inspector y panel de vista mediante ResizeObserver; la prueba espera como máximo tres segundos de asentamiento y conserva las aserciones de geometría/oclusión. No se fusiona esa ejecución fallida.

La prueba adicional de actualización real desde un shell RC6.1 detectó respuestas HTTP antiguas durante la instalación de una caché nueva. La precarga usa ahora Request con cache:reload para descargar cada recurso de la nueva versión. Se añade una regresión que verifica ese requisito para todas las entradas, sin activar forzosamente el worker mientras haya pestañas antiguas.

Verificación posterior: `tests/browser_upgrade.py` pasa con shell RC6.1 real, actualización en espera con pestaña antigua, activación RC8 tras cerrar esa pestaña, guardado idéntico byte a byte y recarga offline. Quality obtiene el commit RC6.1 y repite este recorrido.

La segunda ejecución remota `47701514853` encontró que Playwright wait_for_function necesita evaluación dinámica que WebKit rechaza con la CSP del juego. La espera de asentamiento se cambia a comprobaciones repetidas con evaluate, manteniendo el límite temporal y todas las aserciones; no se permite unsafe-eval ni se desactiva la CSP.

## Registro histórico previo a RC8

# Registro de QA · v1.0.0-rc.1

## Release Candidate 1

- Full Control v0.7.0: 54 pruebas Node, Chromium con mando simulado, teclado, audio, capítulos, narrativa, PWA y Pages correctos (run 47566250590).
- Revisión estática: se cierran reciclaje y talentos tras liquidación, identificadores heredados, guardados con duplicados, posiciones no canónicas, grupos vacíos y estados de combate incoherentes, selector de mando sin opciones disponibles y temporizador con talentos pendientes.
- Seis pruebas nuevas, incluidas 50 expediciones de muestra distribuidas entre las cinco clases. Resultados de RC1 confirmados: 60/60 pruebas Node, Chromium sin errores JS ni HTTP, modo offline, artefactos de capturas y despliegue Pages exitosos en ejecución [47566946776](https://github.com/ivan7800/Ashen-cycle-404/actions/runs/47566946776), commit `4c3f537a4fd44394ea35bf666cd3e2b1342c8ed6`. Las 50 simulaciones del capítulo I dieron 10/10 victorias con cada clase (Centinela, Acechador, Médium, Custodio, Alquimista). La campaña simulada registró victoria en I, II y III, derrota y victoria en IV. Estos resultados no certifican dificultad ni calidad percibida por jugadores. No se alteró el balance deliberadamente. Pruebas físicas, valoración audiovisual y accesibilidad manual pendientes. REA no ejecutado.


## Full Control

- Chronicle v0.6.0: 49 pruebas Node, Chromium (incluidos cuatro jefes, Web Audio, diario y modo offline) y Pages correctos en run 47565314513. Se confirma la reparación de los bloqueos anteriores de Art II y Audio.
- Full Control: cinco pruebas unitarias nuevas y recorrido real de interfaz con Gamepad API simulada, teclado y preferencias persistentes. CI de esta revisión pendiente. No se ha conectado un mando físico, ni se ha comprobado accesibilidad con lector de pantalla. REA no ejecutado.


## Chronicle

- Echoes of Ash: pruebas Node superadas (43); fixtures visuales de los cuatro jefes llegaron a completarse, pero el smoke falló esperando AudioContext (run 47564444269), impidiendo Pages. El script de instrumentación era una función no invocada; se ejecuta ahora como IIFE. Se prueban sliders con teclado en vez de fill.
- Chronicle: seis nuevas pruebas de selección, recompensas, costes, persistencia, compatibilidad y epílogos; prueba de elección y diario en Chromium. CI de esta revisión pendiente. La campaña previa puede ignorar los eventos sin alterar su RNG. REA consultado documentalmente, no instalado ni ejecutado.

## Echoes of Ash

- Art II: 38/38 pruebas Node superadas en ejecución 47563871242; prueba Chromium falló en la aserción del capítulo de un jefe, despliegue omitido. Causa exacta de discrepancia no demostrada. Se aislaron los contextos y se añadieron comprobaciones del guardado y selector específico.
- Audio: cinco pruebas unitarias nuevas para composición, selección, niveles, señales y ciclo Web Audio con doble de prueba; prueba Chromium de activación y persistencia de controles. Resultados de esta revisión pendientes de CI. No se ha escuchado el audio en hardware físico. REA no disponible en el entorno.

## Art II

- Art I: pruebas de motor, Chromium, modo offline, artefactos de capturas y Pages confirmados en ejecución 47562731577.
- Art II: 20 atlas, 4 arenas y pruebas de integridad; fixtures aislados de los cuatro capítulos para comprobar presentación, no para acreditar victoria. CI de esta revisión pendiente. No se modifican las reglas ni guardados. Valoración artística manual pendiente; REA no ejecutado.

## Art I

- Depth II: CI, Chromium, modo offline y Pages superados en ejecución 47561788693.
- Nueva revisión: pruebas de catálogo y caché, capturas de campamento, mapa, combate y móvil; CI pendiente de resultado. No se modifican motor, reglas, datos ni persistencia. Arte vectorial de cuadrícula original, animaciones por CSS (no spritesheets individuales); valoración artística humana pendiente.

## Depth II

- Node 22.16.0: 35/35 pruebas locales superadas (incluye las 28 anteriores y siete regresiones de nuevas clases, enemigos, spawners, equipo legendario y guardado). Se mantienen las simulaciones previas de campaña.
- Depth I: GitHub Actions run 47561363684 completado correctamente, incluidos Chromium emulado de escritorio y móvil, modo offline y despliegue Pages.
- Depth II: CI y despliegue de esta revisión pendientes de verificar; equilibrio humano y arte premium pendientes. No se ejecutó REA.

## Depth I

- Base local verificada contra los hashes Git de los módulos y pruebas de main. Node 22.16.0: 28/28 pruebas superadas, incluidas 500 semillas, 30 expediciones y campaña completa.
- Seis nuevas pruebas de cartas, sinergias, combate, talentos y guardado v1. Las ilustraciones SVG son provisionales; no se ha verificado el navegador ni el despliegue. REA no está instalado.

## Actualización 0.1.1

- Node.js 22.16.0: 22/22 pruebas superadas, incluidas las 19 anteriores.
- Tres regresiones nuevas: importación de terreno sobre campamento o zona ilegal; vida superior al máximo real; identificadores de cartas heredados y coordenadas fuera del mapa.
- Campaña reproducida: victorias I, II, III; derrota y victoria IV.
- No se ejecutó REA, ni se ha probado Chromium en esta actualización. CI y Pages pendientes.
- Conexión Git directa desde el entorno de trabajo: fallo DNS; se conserva el ZIP original.

## Registro histórico 0.1.0

## Evidencias observadas

- Node.js 22.16.0: 19 pruebas del motor exitosas (incluye 500 semillas de rutas cerradas conectadas y unicidad de casillas, diversidad de mapas, bloqueo/desbloqueo, 24 cartas, recursos, botín, equipos, guardado, retirada, muerte, rasgos, jefes y progresión).
- 30/30 semillas del capítulo I completadas por un agente heurístico que utiliza acciones del motor, sin alterar estadísticas ni inventario. No implica que todas las estrategias humanas ganen.
- Una campaña completa desde perfil nuevo: capítulos I, II y III ganados al primer intento, IV perdido una vez y luego ganado; botín y mejoras obtenidos mediante acciones normales. La prueba adicional de desbloqueo usa equipo artificial para aislar el comportamiento del jefe; no se confunde con el ensayo de campaña.
- Corregidos dos problemas detectados: saturación de mano por descarte y curación explotable por intercambio de armadura.
- Se intentó abrir Chromium del entorno en localhost y 127.0.0.1. La política del navegador denegó ambas navegaciones con `ERR_BLOCKED_BY_ADMINISTRATOR`. No se cambió esa política. No hay resultado E2E positivo ni capturas verificadas de la interfaz.
- La referencia REA del proyecto se consultó; no había ejecutable `rea` disponible ni un artefacto original autorizado para analizar. Se realizó desarrollo de código original, no descompilación ni extracción de Loop Hero.

## Pendiente antes de una publicación definitiva

- GitHub Actions: ejecutar el smoke de Chromium (inicio, construcción, descarte, marcha, recarga, exportación, códice, modo offline y viewport móvil emulado).
- Prueba manual en navegadores reales (Chrome/Edge, Firefox, Safari iOS) y dispositivos físicos. Verificar audio, ergonomía móvil, importación de copias, PWA, rendimiento prolongado y accesibilidad.
- Playtesting humano y ajuste de dificultad/variedad. El arte es pixel art original procedimental de baja resolución; no se afirma paridad audiovisual o de contenido con un juego comercial.
- No se ha publicado ningún repositorio desde esta sesión. El paquete contiene un workflow de Pages que debe pasar antes del despliegue.


## Grimdark Art I — candidate increment
- Adds five original indexed PNG backgrounds (320px wide), four region compositions and camp. Existing SVG catalog/atlases retained.
- Visual building level indicators and class preview, no changes to engine or save schema.
- Adds raster integration/cache test. CI and manual artistic acceptance must be checked separately; no new run is claimed here.
- Remaining: full sprite animation, card art, boss mechanics, balance, narrative, adaptive audio and physical acceptance.


## Grimdark Art II — guardians
- Four bespoke vector pixel-grid designs with separately drawn combat poses. Guardian cues reflect existing combat rules; no new boss phase or balance change.
- Added cue boundary tests, atlas uniqueness tests, browser fixture cue assertions. New CI run required.


## Grimdark Art III — reliquary
- Four original resident portraits and five equipment slot icons; effective equipment comparison uses the real stats engine, not a heuristic.
- Tests cover projection parity, stat caps, no mutation and cached art. Browser fixture includes one generated loot item and resident portraits. CI and artistic acceptance pending.


## Grimdark — optional Ash Oath
Baseline simulation found 25/25 wins in Chapter I for prudent, aggressive and novice policies; no-gear negative control 19/25. A uniform harder variant made Chapter IV excessively harsh; a chapter-adjusted candidate yielded 12/25 prudent and 15/25 aggressive wins at Chapter IV with level-2 buildings. Added 1,000 deterministic sample audit, tests for locked mode, persistence, rewards and browser selection. Normal rules unchanged. Synthetic progression fixtures do not substitute for physical gameplay acceptance. CI must be checked for final integrated results.


## Classic visual recovery — owner feedback
Restored RC1 camp, regional battle backgrounds, original four guardian sprites/atlases and card presentation from baseline 53dd862c7522eb9c9afd44f847c3f06b4f4adf17. Removed unapproved portrait/equipment illustrations from default rendering. Experimental assets preserved in repository/history and backup branch; not precached. Kept all functional additions: comparison of equipment stats, guardian cues, building level display, class preview, oath mode, 1,000-run audit and saves. No new premium art claimed; see ART-BIBLE.md.
Updated browser assertions to verify restored scene loading, retained mechanics, and absence of unapproved illustrations. Guardian byte identity checked against Git baseline. New CI run required.


## Eternal Loop — terrain systems I
Four derived terrain formations, orthogonal adjacency masks, placement preview and actual armor/extra attack/healing/resource effects, plus forest spawn risk. Existing classic artwork and save schema retained. Added focused regression tests and browser assertions; new CI required. Premium raster visual slice and broader content expansion remain pending.


## Eternal Loop — Art Preview 19 (candidato)
203 recursos rasterizados, 31 cartas, 20 atlas de combate, 4 arenas, 28 terrenos y 16 construcciones regionales. HUD renovado. Se conserva el motor original. El arte clásico sigue disponible con el selector o ?art=classic. Ver README-PREVIEW.txt y QA-REPORT.json. Pruebas originales conservadas; se añade regresión Eternal HTTP/PWA y cuatro guardianes animados. La aceptación artística y partida humana siguen pendientes.


## Eternal Loop — Preview 20: Campamento interactivo
Plano de seis parcelas seleccionables con cuatro estados visuales y ficha de coste, beneficio y nivel. Composición de arte original ya incluido, no seis atlas arquitectónicos nuevos. Reutiliza las reglas existentes de build(), los mismos guardados y el modo clásico. Se añaden pruebas de proyección, costes y activos precacheados, y recorrido HTTP de construcción y persistencia. Aceptación manual pendiente.


## Eternal Loop — Preview 21: Reliquary
Diez iconos SVG originales dibujados sobre cuadrícula de 48 píxeles: cinco tipos de equipo y cinco legendarios. Rarezas con color y texto, estadísticas, don legendario incluido, comparación real y valor de reciclaje. Conserva los objetos y las reglas de botín, equipar y reciclar del motor. El modo clásico no usa los iconos nuevos. Pruebas nuevas de catálogo, caché y acciones reales, incluida persistencia y offline. La prueba de legendarios usa un estado controlado y no certifica probabilidades de botín; aceptación visual humana pendiente.


## Eternal Loop — Preview 22: Sinergias mixtas
Cuatro transformaciones derivadas de una carta central y dos vecinas ortogonales: Veta de rescoldo (+1 ataque), Refugio fértil (+2 víveres al pasar), Santuario del alba (+6 curación al pasar), Puesto de caravanas (+1 madera y +1 piedra al pasar). Se conservan las 31 cartas, las cuatro formaciones anteriores, las reglas de colocación y el formato de guardado. Tres anclas activas por receta, orden determinista, reserva automática, avisos de activación/desactivación en tablero y códice. Las recompensas de paso requieren atravesar la casilla y no se conceden al construir. Los nuevos efectos modifican el equilibrio; no son una migración ni nuevos PNG. Añadidas pruebas de geometría, límite, acciones reales, offline y muestra de 400 expediciones deterministas; la muestra no sustituye una partida humana ni mide una política optimizada para sinergias.


## Eternal Loop — Preview 23: Echoes of Ash, partitura adaptativa
Quince temas procedurales originales (doce conservados y tres nuevos de combate regional), cada uno con cuatro frases de 16 pasos, motivos, armonías, drones y pulsos tonales regionales. Transición suave entre buses, liberación de osciladores, límite de 96 voces, mute independiente y silencio al ocultar la pestaña. Catálogo en opciones y tema actual en expedición. No se descargan muestras ni se usa RNG de juego; no se cambia el motor ni el guardado. La prueba Web Audio verifica planificación y limpieza, no la calidad musical percibida ni dispositivos de audio físicos.


## Eternal Loop — Preview 24 / 1.0.0-rc.2
Candidata final, no GOLD. Corregidos ataques del eco/atalaya tras muerte por reflejo, pérdida de semilla durante redibujado del campamento, acceso del mando al catálogo musical, y coherencia de versión del shell PWA. Textos de cartas, clase y formación alineados con el motor. Sin migración de guardado: versión de datos 1. Auditoría ampliada a 1.000 expediciones con desglose por clase, pruebas de los tres epílogos mediante duelos finales reales con fixtures de diario, controles, caché y regresión acumulada. Sin cambios deliberados de dificultad ni arte. No se certifica ausencia total de bugs. Para actualizar una PWA controlada, cerrar todas las pestañas/ventanas del juego y volver a abrir. Aceptación manual pendiente.


## Eternal Loop 1.0.0-rc.3 — Claridad táctica
Respuesta a la legibilidad insuficiente: modo claro por defecto, suelos vacíos de baja frecuencia visual, caminos más luminosos, contraste de unidades, etiquetas compactas distintas por carta, indicadores de héroe/enemigos, detalle al tocar/enfocar, zoom local y preferencia gráfica persistente independiente del guardado. Arte atmosférico y clásico conservados; animación Eternal activada por defecto. Cartas sin recortar y nombres de combate contrastados. Sin cambios en el motor, economía ni guardado. Se valida en Chromium y se conserva la aceptación visual humana pendiente.


## Eternal Loop 1.0.0-rc.4 — Pixel Forge
74 recursos SVG originales de cuadrícula de 32 unidades, diseñados para pequeñas escalas: 32 iconos de cartas/campamento, 20 siluetas de personajes, 6 conexiones de camino y 16 variantes de canal. El modo claro utiliza los nuevos sprites en tablero y mano; los modos ambiental y clásico mantienen sus recursos. Los retratos y las animaciones de combate permanecen intactos. Se priorizan siluetas, contraste y continuidad del camino sobre detalle pictórico. No se modifican las reglas ni partidas. La aceptación artística del usuario sigue pendiente.


## Eternal Loop 1.0.0-rc.5 — Pixel Forge: materia y luz
Pulido de los 74 SVG tácticos existentes: rampas discretas de luz y sombra en siluetas, 29 recursos con detalles propios adicionales, seis caminos de adoquín continuo y 15 canales conectados con reflejos y orillas diferenciados. El canal aislado y los iconos también reciben sombreado. Fondos vacíos regionales de contraste reducido y unión de caminos sin huecos. Sin reemplazar retratos, animaciones, reglas ni guardados; arte ambiental y clásico preservados. La calidad perceptiva requiere aceptación humana; se conservan todas las pruebas anteriores y la auditoría de 1.000 expediciones.
