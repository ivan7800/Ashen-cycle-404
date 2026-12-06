# ASHEN CYCLE 404 · Grimdark Definitive Edition · v1.0.0-rc.8

Roguelite web de fantasía oscura: construye el mundo mientras tu aventurero recorre un circuito y combate automáticamente. Elige cuándo arriesgar el botín y cuándo volver al fuego. Inspiración mecánica: el género de expediciones circulares (Loop Hero); no es un port oficial ni una reproducción de sus contenidos. Código, ilustraciones pixel art, nombres, narrativa y sonido sintetizado originales de este proyecto.


## RC8 · candidato integrado

Tablero ajustado al espacio real, mano inferior, gestión por pestañas, combate lateral, vista/restauración y preferencias persistentes. Se recupera el modo rasterizado grimdark como predeterminado; táctico y clásico siguen disponibles. Los 203 PNG existentes conservan sus bytes.

Añade cuatro criaturas de Dark Awakening, cuatro recetas secretas con descubrimientos persistentes y dos modos opcionales: **Fractura**, con corrupción, seis climas deterministas, ofrendas, purificación y tres reliquias malditas; y **Ciclo sin fin**, tras completar la campaña, con guardianes cada tres vueltas. La dificultad de este último deja de crecer en la vuelta 50 y una salvaguarda liquida recursos en la vuelta 1000. Dos epílogos nuevos dependen de la corrupción al vencer al último guardián.

Contenido real: **5 clases · 31 cartas · 15 enemigos ordinarios · 4 guardianes · 4 capítulos · 12 encuentros · 5 finales · 12 talentos · 5 legendarios · 3 reliquias malditas · 6 edificios · 15 temas originales · 4 formaciones y 8 recetas mixtas**. No equivale a todas las ampliaciones del encargo. No es 1.0 GOLD ni una certificación de calidad 9,5.

Consulta [matriz de aceptación](docs/ACCEPTANCE-MATRIX.md), [guardados y recuperación](docs/SAVES.md), [QA](QA.md) y [candidato](RELEASE-CANDIDATE.md). En pantallas con poca altura, móvil horizontal y texto ampliado puede ser necesario desplazar contenido. El zoom manual desplaza solamente el mapa; los paneles secundarios tienen su propio espacio.

```sh
npm test
python -m pip install playwright==1.51.0
python -m playwright install --with-deps chromium firefox webkit
python tools/browser-qa.py
python tools/browser-qa.py --layout
npm run audit:release
```

En Linux con acceso a hardware restringido, `--no-physical-gamepad` evita la consulta de udev; las pruebas de mando simulado siguen ejecutándose. `--allow-missing-webkit` solo sirve para registrar su ausencia local; **Quality exige los tres navegadores sin esa excepción**. Las 11.000 simulaciones no sustituyen playtesting humano.

El resto de este README conserva el registro histórico de versiones y mecánicas; las cifras y decisiones de RC8 anteriores tienen prioridad.


## Jugar localmente

- Windows: instalar Python 3 si no lo tienes, ejecutar `start-windows.cmd` y abrir http://127.0.0.1:8080/.
- Linux/Mint: `bash start-linux.sh` y abrir la misma dirección.
- Alternativa: `python -m http.server 8080 --bind 127.0.0.1`.
- No abrir `index.html` con `file://`: los módulos JavaScript y la PWA necesitan HTTP/HTTPS.

## Publicar en GitHub Pages

Repositorio oficial: https://github.com/ivan7800/Ashen-cycle-404. La primera importación se realiza con el lanzador `IMPORTAR-GITHUB.cmd` (Windows) incluido en el paquete de distribución. Requiere Git, Node.js >=20 y acceso de escritura. Clona el repositorio en una carpeta nueva, ejecuta las pruebas y publica sin force push. Si el repositorio ya contiene archivos distintos del ROADMAP inicial, se detiene para evitar sobrescribir cambios.

Después, en GitHub: Settings > Pages > Build and deployment > Source > GitHub Actions. Ejecutar el workflow manualmente si el primer intento fue anterior a la configuración. Las pruebas del motor y el smoke test de Chromium deben pasar antes de publicar.

Jugar en https://ivan7800.github.io/Ashen-cycle-404/. Comprobar la versión desplegada en Opciones y [GitHub Actions](https://github.com/ivan7800/Ashen-cycle-404/actions). La publicación requiere superar Quality. RC1 es una referencia histórica.

El workflow publica exclusivamente HTML/CSS/JS, imágenes y manifiesto, no pruebas ni herramientas. Alternativamente, para una prueba manual se puede configurar Pages desde `main` / `(root)`; esa alternativa no impone el gate de calidad.

## Release Candidate 1

Candidata a versión final, no GOLD. Auditoría de identificadores, acciones después de finalizar, unicidad de progreso, geometría de campamento, grupos de enemigos, vida y coherencia de combate importados. Navegación con selector vacío o sin opciones habilitadas acotada. Nuevas simulaciones de las cinco clases mediante acciones públicas. No se modifican las estadísticas ni se declara equilibrio humano a partir de simulaciones. Véase `RELEASE-CANDIDATE.md` para aceptación manual.

## Full Control

Ratón, teclado y pantallas táctiles; mando mediante Gamepad API con mapeo estándar (Xbox/PlayStation cuando el navegador lo expone). Cruceta/stick: foco espacial; A/✕: confirmar; B/○: cancelar; X/□: poción; Y/△ o Start: pausa; LB/RB: sección anterior/siguiente. Izquierda/derecha modifica selectores y sliders; arriba/abajo permite salir. Tab, flechas, Intro, P y 1/2/4 funcionan con teclado; los controles nativos conservan su teclado habitual. Semilla manual e importación de archivos requieren teclado/ratón; algunas políticas de navegador requieren una interacción física para activar audio. Ajustes persistentes de texto ampliado, contraste, movimiento reducido y mando. Los mandos físicos requieren validación manual.

## Chronicle · Recuerdos del fuego

Cuatro habitantes del campamento (Mara, Oren, Sira y Bel), con diálogos según el capítulo desbloqueado. Doce encuentros opcionales, tres por capítulo, disponibles en el fuego durante las primeras tres vueltas al estar en pausa. La semilla cambia el orden. Cada decisión modifica los recursos de la expedición y registra el recuerdo en el códice; puede omitirse sin bloquear la campaña. El epílogo del capítulo IV depende de las decisiones acumuladas: memoria, poder o equilibrio. El diario conserva la última elección por encuentro; las decisiones no afectan al generador aleatorio del combate. Formato de guardado v1 compatible.

## Echoes of Ash · Audio

Doce temas originales sintetizados con Web Audio: campamento, cuatro regiones, combate normal, cuatro jefes, victoria y derrota. Cada tema tiene su propia progresión armónica, melodía y tempo. Efectos para construcción, equipo, pociones, talentos, encuentro, golpes, críticos y resultados. Volumen general, música y efectos independientes, apagados inicialmente para respetar las políticas de reproducción automática. La planificación reduce la música; ocultar la pestaña silencia los buses. Sin descargas musicales, sin muestras de terceros y compatible con el guardado v1 anterior. La calidad sonora se debe valorar escuchando en equipo físico.

## Dark Pixel Edition · Art II

Cuatro ambientes de capítulo con arenas diferenciadas, atlas de cuatro poses de combate por cada unidad, efectos de armas y criaturas, partículas ambientales y escala de jefes. Las poses se componen a partir de las siluetas originales y efectos vectoriales; no son animación dibujada a mano fotograma a fotograma. La preferencia de movimiento reducido desactiva los efectos animados.

## Dark Pixel Edition

Arte SVG de cuadrícula 64×64 creado para el juego: siluetas transparentes diferenciadas, terrenos ilustrados, caminos conectados a la geometría de la ruta, panorama del campamento y arena de combate. Animación de marcha y ataques por familias de enemigos, indicadores de asalto y respeto a movimiento reducido. Las capturas de escritorio, móvil y combate se conservan como artefacto `visual-qa` en Actions. Las reglas y partidas siguen intactas.

## Jugabilidad implementada

- Ruta cerrada procedural, semilla reproducible, marcha y combate automáticos por asaltos, tres velocidades y pausa de planificación.
- Cinco clases diferenciadas; cuatro capítulos con jefes únicos, desbloqueo progresivo y cierre narrativo; repetición de capítulos.
- 31 cartas, con reglas de camino, borde y terreno, eliminación y descarte. Bonificaciones por adyacencia, generación de enemigos, mejoras de curación y defensa.
- 11 enemigos ordinarios y 4 jefes; evasión, veneno, reflejo, robo de vida, ataques múltiples, eco invocado.
- 5 huecos de equipo, botín por rareza/nivel, intercambio y reciclaje; cinco piezas legendarias con nombre y bonificación por hueco. El Custodio replica al primer atacante de cada asalto; el Alquimista purga y cura cada tres asaltos. 12 talentos y elecciones al subir de nivel.
- 6 edificios de campamento con 3 niveles, 4 recursos, desbloqueo de clases y cartas, pociones, retorno programado y penalizaciones de retirada/derrota.
- Bestiario, atlas, historial, opciones, exportación/importación JSON validada, guardado automático, PWA offline después de primera carga y efectos/música sintetizados opcionales.

## Controles

Selecciona carta, pulsa casilla resaltada, reanuda. Puedes descartar cartas seleccionadas; equipa objetos incluso en combate. Espacio pausa/marcha cuando no hay un control enfocado; P poción, 1/2/4 velocidad y Esc cancela la selección. Los botones funcionan con ratón, teclado y toque. La marcha se pausa al cambiar de pestaña o navegar por el menú. El audio requiere interacción del usuario.

## Arquitectura

- `src/data.js`: catálogo de reglas y contenido.
- `src/engine.js`: estado, RNG determinista, mapas, colocación, combate, progresión; independiente del DOM.
- `src/storage.js`: validación y persistencia de partidas, exportación/importación.
- `src/ui.js`: presentación y eventos, temporizador, audio Web Audio.
- `assets/`: arte propio; `tools/art.py` reproduce las ilustraciones PNG con Pillow (no hace falta para jugar).
- `sw.js`: caché local versionada. Cambiar su versión y listado al publicar cambios de recursos.
- `tests/`: pruebas del motor y smoke de interfaz.

No hay backend, dependencias de ejecución externas, cuentas, analytics, servicios de terceros ni claves. La política CSP restringe carga de scripts y recursos al mismo origen. El almacenamiento local no es una frontera antifraude y las partidas exportadas pueden modificarse; no guardar datos sensibles allí. No se ofrece multijugador ni sincronización cloud.

## Validación

```sh
npm test
# Smoke opcional: en otra terminal, iniciar el servidor en el puerto 8765.
python -m pip install playwright==1.51.0
python -m playwright install chromium
python tests/browser_smoke.py
```

Consultar `QA.md` para resultados reales y limitaciones. Versión inicial, no equivalencia 1:1 con ningún videojuego comercial ni certificación de producción.


### Juramento de ceniza (desafío opcional)
Se desbloquea al vencer los cuatro capítulos. Refuerza a enemigos y guardianes con multiplicadores ajustados por capítulo; no cambia el ciclo original. La victoria concede 10 de esencia en lugar de 5 y queda marcada en las crónicas. El guardado v1 sigue siendo compatible. Auditoría reproducible: `npm run audit:balance` (1.000 simulaciones con perfiles sintéticos, no partidas humanas).


## Classic visual recovery — owner feedback
Restored RC1 camp, regional battle backgrounds, original four guardian sprites/atlases and card presentation from baseline 53dd862c7522eb9c9afd44f847c3f06b4f4adf17. Removed unapproved portrait/equipment illustrations from default rendering. Experimental assets preserved in repository/history and backup branch; not precached. Kept all functional additions: comparison of equipment stats, guardian cues, building level display, class preview, oath mode, 1,000-run audit and saves. No new premium art claimed; see ART-BIBLE.md.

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


## Eternal Loop 1.0.0-rc.6.1 — Pixel Forge: materia y luz
Pulido de los 74 SVG tácticos existentes: rampas discretas de luz y sombra en siluetas, 29 recursos con detalles propios adicionales, seis caminos de adoquín continuo y 15 canales conectados con reflejos y orillas diferenciados. El canal aislado y los iconos también reciben sombreado. Fondos vacíos regionales de contraste reducido y unión de caminos sin huecos. Sin reemplazar retratos, animaciones, reglas ni guardados; arte ambiental y clásico preservados. La calidad perceptiva requiere aceptación humana; se conservan todas las pruebas anteriores y la auditoría de 1.000 expediciones.

## RC6 — Living Board (candidata)
19 SVG originales de suelo: 16 variantes regionales y tres bases de terreno. Se integran bajo las siluetas de RC5, sin cambiar cartas, reglas, guardados ni modos clásico/ambiental. Reflejos y humo CSS discretos, solo durante marcha y con movimiento permitido; alto contraste excluido. Caché RC6 y pruebas de precarga, integridad y decodificación. Aceptación visual y CI pendientes hasta comprobar resultados.

## RC6.1 — Visual recovery
Por valoración del titular, se restablece exactamente el CSS de RC5 y su lista de precarga. Los 19 SVG experimentales Living Board se conservan en el repositorio pero no se cargan ni se precachean. Se conserva la prueba dinámica de versión de caché, el motor, los 74 sprites originales, los modos gráficos y el guardado v1. No se integra RC7. Aceptación visual humana pendiente.
