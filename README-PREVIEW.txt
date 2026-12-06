ASHEN CYCLE 404 — ETERNAL LOOP · Art Preview 19
Candidato de integración basado en Art Preview 18; el informe QA-REPORT.json conserva los resultados locales originales.

Windows: Python 3 instalado, ejecutar START-WINDOWS.cmd.
Linux: bash start-linux.sh y abrir http://127.0.0.1:8080/.

Novedad: interfaz de expedición con columna lateral de mando en escritorio, tablero adaptado a la pantalla, mano ilustrada, estado de selección accesible, retrato ampliado y equipo compacto. En modo Eternal, formaciones y ayuda de carta pasan debajo de la mano; el modo clásico sigue disponible.

31 cartas ilustradas, cuatro arenas raster, 20 unidades animadas (80 fotogramas), 28 terrenos y 16 construcciones regionales. Para animaciones nuevas, activar Animación Eternal en Opciones o combate. Sin cambios en simulación ni esquema de guardado.

QA: 203 recursos rasterizados y 361 rutas de caché verificadas. Regresión Chromium en memoria superada, cuatro regiones y cuatro resoluciones; prueba de seis cartas visibles a 1280×800, selección accesible y contraste/texto ampliado en móvil. Nueve módulos no visuales idénticos a Preview 18. Reproducir: node --experimental-default-type=module tools/verify-preview.mjs; python tools/qa-render-example.py (Pillow, Playwright, Chromium). Consulta QA-REPORT.json; las capturas locales históricas se conservan en el ZIP de distribución. GitHub Actions genera capturas nuevas.

HTTP: 200. Chromium bloquea navegación local por política administrativa, PWA/offline no validados. La publicación depende de las comprobaciones de GitHub Actions. No es GOLD. Aceptación artística y partida humana pendientes.
