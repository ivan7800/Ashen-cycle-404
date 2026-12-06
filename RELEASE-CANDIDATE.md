# ASHEN CYCLE 404 — Eternal Loop Edition 1.0.0-rc.8

Candidata final de Preview 24. No GOLD ni certificación de ausencia total de defectos. Versión de guardado 1.

## Alcance
4 capítulos, 5 clases, 11 enemigos ordinarios, 4 guardianes, 31 cartas, 8 tipos de formación/sinergia, 12 recuerdos y 3 epílogos. 6 construcciones de 3 niveles, 5 tipos de equipo y 5 legendarios. 20 atlas de 4 poses, 203 PNG de renovación artística, 10 iconos SVG de equipo, 15 temas originales procedurales. Juego estático sin cuentas, telemetría ni dependencias de ejecución externas. PWA con guardado local y exportación JSON. Ratón, teclado, táctil y mando estándar mediante Gamepad API; ajustes de accesibilidad.

## Evidencia y publicación
La PR de RC2 exige Node, Chromium y auditoría de 1.000 expediciones. El artefacto visual-qa de Actions incluye capturas y synergy-balance.json. Consultar el commit RC2 en https://github.com/ivan7800/Ashen-cycle-404/actions; no se anticipan resultados de CI. La prueba de campaña recorre capítulos con acciones públicas y mejoras obtenidas; los tres epílogos se prueban adicionalmente con diarios controlados y un combate final real. Los ensayos de audio son técnicos y los mandos se simulan.

## Aceptación manual antes de GOLD
- [ ] Completar los cuatro capítulos naturalmente; verificar duración, dificultad y las cinco clases.
- [ ] Revisar doce recuerdos y tres epílogos en condiciones reales.
- [ ] Escuchar los quince temas y efectos.
- [ ] Validar arte y legibilidad a resoluciones físicas.
- [ ] Probar mandos físicos Xbox, PlayStation, Steam Deck y táctil.
- [ ] Instalar PWA, exportar/importar y arrancar offline en equipos reales; Safari/iOS no certificado.
- [ ] Confirmar URL y versión publicada en Opciones.
- [ ] Confirmar licencia de distribución por el titular. Repositorio público no equivale a licencia abierta.

## Limitaciones
No auditoría externa certificada, no REA, no revisión perceptiva o física completa. El balance se estima con políticas y semillas determinadas, no representa tasas de éxito humanas. Construcciones y sinergias comparten parte del arte. Si una pestaña conserva una versión anterior, cerrar todas las ventanas del juego y reabrir para activar el nuevo service worker. No borrar datos del sitio sin exportar antes la partida.


## Eternal Loop 1.0.0-rc.3 — Claridad táctica
Respuesta a la legibilidad insuficiente: modo claro por defecto, suelos vacíos de baja frecuencia visual, caminos más luminosos, contraste de unidades, etiquetas compactas distintas por carta, indicadores de héroe/enemigos, detalle al tocar/enfocar, zoom local y preferencia gráfica persistente independiente del guardado. Arte atmosférico y clásico conservados; animación Eternal activada por defecto. Cartas sin recortar y nombres de combate contrastados. Sin cambios en el motor, economía ni guardado. Se valida en Chromium y se conserva la aceptación visual humana pendiente.


## Eternal Loop 1.0.0-rc.4 — Pixel Forge
74 recursos SVG originales de cuadrícula de 32 unidades, diseñados para pequeñas escalas: 32 iconos de cartas/campamento, 20 siluetas de personajes, 6 conexiones de camino y 16 variantes de canal. El modo claro utiliza los nuevos sprites en tablero y mano; los modos ambiental y clásico mantienen sus recursos. Los retratos y las animaciones de combate permanecen intactos. Se priorizan siluetas, contraste y continuidad del camino sobre detalle pictórico. No se modifican las reglas ni partidas. La aceptación artística del usuario sigue pendiente.


## Eternal Loop 1.0.0-rc.8 — Pixel Forge: materia y luz
Pulido de los 74 SVG tácticos existentes: rampas discretas de luz y sombra en siluetas, 29 recursos con detalles propios adicionales, seis caminos de adoquín continuo y 15 canales conectados con reflejos y orillas diferenciados. El canal aislado y los iconos también reciben sombreado. Fondos vacíos regionales de contraste reducido y unión de caminos sin huecos. Sin reemplazar retratos, animaciones, reglas ni guardados; arte ambiental y clásico preservados. La calidad perceptiva requiere aceptación humana; se conservan todas las pruebas anteriores y la auditoría de 1.000 expediciones.

## RC6 — Living Board (candidata)
19 SVG originales de suelo: 16 variantes regionales y tres bases de terreno. Se integran bajo las siluetas de RC5, sin cambiar cartas, reglas, guardados ni modos clásico/ambiental. Reflejos y humo CSS discretos, solo durante marcha y con movimiento permitido; alto contraste excluido. Caché RC6 y pruebas de precarga, integridad y decodificación. Aceptación visual y CI pendientes hasta comprobar resultados.

## RC6.1 — Visual recovery
Por valoración del titular, se restablece exactamente el CSS de RC5 y su lista de precarga. Los 19 SVG experimentales Living Board se conservan en el repositorio pero no se cargan ni se precachean. Se conserva la prueba dinámica de versión de caché, el motor, los 74 sprites originales, los modos gráficos y el guardado v1. No se integra RC7. Aceptación visual humana pendiente.

## RC8 — Grimdark Definitive · Interface candidate
Primera entrega de la renovación integral: modo raster regional atmosférico por defecto para nuevas preferencias, modo táctico y clásico conservados, mapa con presupuesto vertical adaptativo, controles superiores, mano horizontal, combate y gestión en columna lateral desplazable, pantalla completa y restablecimiento de vista. Hoja adicional assets/definitive.css; CSS RC5 intacto, sin sustituir arte. Nuevas capturas y aserciones de viewport en ocho resoluciones de escritorio y dos móviles. No se integra RC7 ni se amplían los catálogos en este incremento. CI, aceptación perceptiva y despliegue pendientes.
