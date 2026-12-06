# Matriz de aceptación · Grimdark Definitive RC8

Los estados describen este candidato; los objetivos de diseño no se convierten en hechos por figurar en el encargo. No es 1.0 GOLD.

| Requisito | Estado | Implementación / archivo | Prueba / evidencia | Límite pendiente |
|---|---|---|---|---|
| Inspeccionar main, historial, PR #17/#19 | Implementado y verificado | Base d2b309a; integración selectiva | Ramas y diferencias Git; backup/pre-definitive-20261206 | Las PR históricas no se fusionan enteras |
| Tablero, mano y controles en escritorio | Implementado; validación multiplataforma en Quality | src/layout.js, assets/definitive.css | tests/browser_layout.py: ocho tamaños × tres escalas CSS, oclusión y geometría | Zoom emulado mediante viewport equivalente; aceptación visual humana |
| Mano llena, inventario lleno, combate | Implementado; validación en Quality | Gestión por pestañas y HUD | Chromium/Firefox/WebKit, acciones reales y fixtures de guardianes | No equivale a dispositivos físicos |
| Móvil vertical y horizontal | Implementado parcialmente | HUD con vida; paneles secundarios después del mapa | Capturas 390×844 y 844×390 | En horizontal de poca altura se admite desplazamiento vertical; no caben todos los elementos legibles |
| Fullscreen, zoom, reset, preferencias | Implementado | Controles Vista; layout separado del progreso | Pruebas de zoom, persistencia, reset y selección | Fullscreen depende del permiso del navegador |
| Recuperar arte rasterizado | Implementado | Modo grimdark predeterminado; 203 PNG sin modificar | ASSET-PROVENANCE.json, comparativas antes/después | Recuperación y selección de recursos existentes; no se atribuye arte nuevo premium |
| Arte de toda la experiencia / menú cinematográfico nuevo | Implementado parcialmente | Marcos, estados, campamento, presentación y HUD | Capturas y modos clásico/táctico reversibles | No se ha dibujado un menú nuevo ni rehecho todo el catálogo |
| Siete clases | Implementado parcialmente | Cinco clases conservadas | Todas cubiertas en simulación y regresiones | Dos clases nuevas con arte y equilibrio pendientes |
| 24 enemigos y 8 guardianes | Implementado parcialmente | 15 ordinarios y 4 guardianes | Cuatro criaturas recuperadas de #17; tests/dark-awakening.test.js | Faltan 9 ordinarios y 4 guardianes para la cifra orientativa |
| Combate y anticipación | Implementado parcialmente | Atlas y velocidades conservados; maldición y renovación | Cues de cuatro jefes, asaltos reales y sonido | No se añaden fases nuevas a los cuatro jefes |
| 50 cartas / 24 sinergias | Implementado parcialmente | 31 cartas, 4 formaciones y 8 recetas mixtas | tests/synergies.test.js, colocación legal y recompensas al pasar | Faltan cartas y combinaciones para esos objetivos |
| Descubrimientos secretos | Implementado | Cuatro recetas con pistas, diario persistente | Acciones de colocar/disolver, UI y guardado | Recetas originales siguen documentadas |
| Corrupción con decisiones | Implementado | Modo Fractura, grados 0–3, ofrenda, purificación | tests/world.test.js; 500 expediciones Fractura | No transforma identificadores de terreno ni añade jefe secreto |
| Clima y ciclo temporal | Implementado parcialmente | Seis climas deterministas, cuatro fases; efectos en Fractura | RNG de combate intacto, atributos y previsión | Presentación sutil; no hay una pista sonora nueva por fenómeno |
| Campamento vivo / 10 edificios | Implementado parcialmente | Seis edificios de tres niveles, cuatro residentes | Recorridos existentes de construir, costes y persistencia | Cuatro edificios y más reactividad pendientes |
| 30 talentos / 20 legendarios | Implementado parcialmente | 12 talentos y 5 legendarios conservados | Pruebas del motor y equipamiento reales | Objetivos de ampliación pendientes |
| Reliquias malditas | Implementado | Tres vínculos de expedición, coste/beneficio y elección única | Ventajas, costes, límites y guardado comprobados | Iconografía heredada; no tres ilustraciones nuevas |
| 6 capítulos / 40 encuentros / 5 finales | Implementado parcialmente | 4 capítulos, 12 encuentros, 5 finales | Tres originales + dos epílogos por corrupción tras victoria real | Dos capítulos y más encuentros pendientes |
| Endgame / NG+ / infinito | Implementado parcialmente | Ciclo sin fin tras campaña, jefes cada tres vueltas, récords en crónicas | 500 simulaciones; límite de dificultad y retirada | NG+ nuevo, logros y colecciones pendientes; salvaguarda en vuelta 1000 |
| Audio / 25 temas | Implementado parcialmente | 15 temas originales conservados, dos efectos de criaturas recuperados | Web Audio real, limpieza, mute, offline | No hay 25 composiciones ni mezcla ambiental separada; escucha humana pendiente |
| Teclado, ratón, táctil, mando | Implementado parcialmente | Controles originales y pestañas accesibles | Teclado, táctil y mando estándar simulado | Xbox, PlayStation y Steam Deck físicos pendientes |
| Accesibilidad | Implementado parcialmente | Contraste, texto ampliado y movimiento reducido conservados | Foco, mando, preferencias y reduced-motion | Texto ampliado puede requerir desplazamiento; revisión con lector de pantalla pendiente |
| Seguridad / guardados | Implementado | Validación, prevención de propiedades peligrosas, copia previa | Fixture real RC6.1, JSON adversarial y claves persistentes | Almacenamiento local no es antifraude; sin certificación externa |
| PWA y actualización | Implementado | Caché RC8, módulos y criaturas precargados | Pruebas offline, shell coherente y listado de caché | La activación espera al cierre de pestañas antiguas |
| Rendimiento | Implementado parcialmente | Audio acotado, paneles secundarios, ajuste medido | Métricas sintéticas de acciones y tiempos de simulación | DOM completo aún se reconstruye; GPU modesta y 8 GB físicos pendientes |
| QA reproducible | Implementado | Node, suites HTTP, 11.000 expediciones | docs/qa y artefacto visual-qa de Quality | Las simulaciones no sustituyen una partida humana |
| main y Pages | Gate de publicación | .github/workflows/pages.yml | Solo fusionar con Quality correcto; verificar URL y versión tras desplegar | Consultar la ejecución del commit publicado |
| Calidad 9,5 / 1.0 GOLD | Pendiente | Candidato RC8 | No se asigna nota sin aceptación | Necesita playtesting, aceptación artística y dispositivos físicos |
