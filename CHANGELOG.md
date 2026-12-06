# RC8 · Grimdark Definitive Edition

- Integra selectivamente la distribución de #19 y las cuatro criaturas de #17, conservando el CSS RC5 y todos los recursos anteriores.
- Añade ajuste de mapa por medidas reales, gestión por pestañas, HUD compacto, inspector en modo grimdark, zoom/pantalla completa y preferencias separadas del progreso.
- Fractura opcional: corrupción con grados y recompensas, ofrendas, purificación, seis climas deterministas, tres reliquias de coste/beneficio y dos epílogos adicionales.
- Ciclo sin fin desbloqueado tras campaña: guardianes cada tres vueltas, dificultad acotada y salvaguarda de duración.
- Cuatro recetas secretas y descubrimientos persistentes; se mantienen las cuatro anteriores y las cuatro formaciones.
- Conserva formato de guardado v1, añade copia previa a RC8, rechaza propiedades peligrosas y objetos duplicados; el generador de botín evita colisiones de identificadores.
- Quality exige Node, smoke HTTP, geometría e interacción en Chromium/Firefox/WebKit y 11.000 simulaciones reproducibles antes de Pages.
- No se añaden las dos clases ni los dos capítulos propuestos; ver matriz completa. La aceptación artística y física siguen pendientes.

---

# Changelog

## 1.0.0-rc.1 — Release Candidate

- Endurecimiento de validación de guardados y acciones de motor; rechazo de progresos duplicados, grupos vacíos, vida imposible y claves no canónicas.
- Límite del recorrido de selectores para evitar bucles, velocidad validada y temporizador detenido cuando hay talentos pendientes.
- Seis regresiones adicionales, incluidas 50 simulaciones de las cinco clases. Lista de aceptación manual y registro de QA; sin cambios de equilibrio intencionados.

## 0.7.0 — Full Control

- Gamepad API estándar, navegación espacial por cruceta/stick y flechas, confirmación y cancelación, cambio de sección y atajos de combate.
- Foco restaurado al actualizar interfaz, incluyendo la opción concreta de cada encuentro; controles táctiles ampliados.
- Texto ampliado, alto contraste, movimiento reducido y habilitación de mando, con guardados compatibles.
- Cinco pruebas unitarias nuevas y recorrido Chromium con mando simulado. Pendiente prueba física y evaluación de accesibilidad manual.

## 0.6.0 — Chronicle

- Cuatro habitantes con diálogos progresivos; doce encuentros opcionales, dos elecciones por encuentro, recursos y diario persistente.
- Tres epílogos determinados por elecciones acumuladas. No se bloquea la campaña ni se modifica el RNG de combate.
- Seis pruebas unitarias adicionales y flujo de decisión en Chromium. Corrección del script de instrumentación de AudioContext y prueba de sliders mediante teclado.

## 0.5.0 — Echoes of Ash

- Motor de audio Web Audio separado, doce temas originales procedurales y efectos diferenciados; selección dinámica según región, combate, jefe y resultado.
- Volúmenes independientes y compatibles con guardados v1, reducción durante planificación y silencio en pestaña oculta; inicialización mediante interacción.
- Pruebas de partituras, selección, niveles, ciclo de audio y controles reales de navegador. Caché PWA ampliada.
- Art II: aislar fixtures de jefes por contexto, comprobar capítulo guardado y esperar selector específico tras recargar. El fallo anterior impedía el despliegue; se mantiene el gate de calidad.

## 0.4.1 — Art II

- 20 atlas de cuatro poses por unidad, con desplazamientos y efectos diferenciados; 4 arenas de capítulo originales, paletas, partículas y escala de jefes.
- Animación ajustada a velocidad de expedición y movimiento reducido; capturas de los cuatro jefes en fixtures de navegador.
- Sin cambios en motor, catálogos ni persistencia. Pruebas de recursos y caché ampliadas.

## 0.4.0 — Dark Pixel Edition (Art I)

- Nueva colección de arte SVG de cuadrícula 64×64: 20 unidades transparentes, terrenos y seis conexiones de camino, más panorama de campamento y arena.
- Animación CSS de marcha, ataques normales, flotantes y pesados; combate con indicadores de acciones y enemigos derrotados. Respeta movimiento reducido.
- Interfaz y cartas renovadas, sin cambios en el motor ni formato de guardado.
- Pruebas de recursos, capturas de QA en Chromium y caché PWA actualizada. Calidad artística subjetiva y animación por fotogramas individuales aún pendientes.

## 0.3.0 — Depth II

- Custodio y Alquimista desbloqueables mediante Vigía y Enfermería, respectivamente; habilidades automáticas propias.
- Cantor del vacío (curación de aliados) y Coloso de escoria (carga periódica); cartas Osario resonante y Cantera maldita.
- Quinta rareza, Legendaria: cinco objetos con nombre y bonificación por hueco. Compatible con guardado v1.
- Siete pruebas nuevas; seis ilustraciones SVG originales provisionales; códice, rareza visual y PWA actualizados.

## 0.2.0 — Depth I

- Cinco cartas desbloqueables, un enemigo con perforación de defensa y cuatro talentos.
- Cuatro sinergias de terreno y seis ilustraciones SVG originales provisionales.
- Validación de catálogos dinámica y rechazo de talentos duplicados; guardados v1 conservados.
- Seis pruebas de regresión adicionales; actualizadas las simulaciones, el códice y la caché PWA.

## 0.1.1

- Validación de importación: geometría de terrenos y límite de vida calculado por el motor.
- Regla geométrica compartida entre construcción y guardado.
- Rechazo de nombres de cartas heredados y tres pruebas de regresión.
- Caché PWA actualizada; formato de guardado v1 conservado.

## 0.1.0

- Motor de expediciones, cuatro capítulos, tres clases, combate automático, progresión, cartas y reconstrucción.
- Arte original, audio sintetizado, interfaz adaptativa, PWA y partidas portables.
- Pruebas deterministas del motor, simulación de campaña, workflow de calidad y despliegue.


## Unreleased — Grimdark Masterpiece / Art I
- New original raster environments for four chapters and the camp.
- Camp building level visualization, class preview, battle and card presentation.
- PWA cache revision and raster asset regression test; RC1 gameplay and saves unchanged.


## Unreleased — Grimdark Masterpiece / Guardians
- Redesigned four guardians and their four independently composed frames.
- Explicit mechanics cues for armor growth, poison/acceleration, reflection/piercing, and double-attack cadence.
- No engine or save changes; updated offline cache and regression coverage.


## Unreleased — Grimdark Masterpiece / Reliquary
- Four resident portraits and five original equipment slot icons.
- Inventory compares actual effective stat changes with engine caps, without modifying saves.
- Adds test coverage and cache revision.


## Unreleased — Juramento de ceniza
- Optional post-campaign challenge with chapter-adjusted enemy and guardian scaling.
- Victory grants 10 essence instead of 5; challenge marked in expedition and chronicle.
- Backward-compatible optional save field; deterministic 1,000-run balance audit and browser coverage.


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


## Eternal Loop 1.0.0-rc.5 — Pixel Forge: materia y luz
Pulido de los 74 SVG tácticos existentes: rampas discretas de luz y sombra en siluetas, 29 recursos con detalles propios adicionales, seis caminos de adoquín continuo y 15 canales conectados con reflejos y orillas diferenciados. El canal aislado y los iconos también reciben sombreado. Fondos vacíos regionales de contraste reducido y unión de caminos sin huecos. Sin reemplazar retratos, animaciones, reglas ni guardados; arte ambiental y clásico preservados. La calidad perceptiva requiere aceptación humana; se conservan todas las pruebas anteriores y la auditoría de 1.000 expediciones.

## RC6 — Living Board (candidata)
19 SVG originales de suelo: 16 variantes regionales y tres bases de terreno. Se integran bajo las siluetas de RC5, sin cambiar cartas, reglas, guardados ni modos clásico/ambiental. Reflejos y humo CSS discretos, solo durante marcha y con movimiento permitido; alto contraste excluido. Caché RC6 y pruebas de precarga, integridad y decodificación. Aceptación visual y CI pendientes hasta comprobar resultados.

## RC6.1 — Visual recovery
Por valoración del titular, se restablece exactamente el CSS de RC5 y su lista de precarga. Los 19 SVG experimentales Living Board se conservan en el repositorio pero no se cargan ni se precachean. Se conserva la prueba dinámica de versión de caché, el motor, los 74 sprites originales, los modos gráficos y el guardado v1. No se integra RC7. Aceptación visual humana pendiente.
