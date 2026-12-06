# Grimdark Definitive Edition · RC8

**Candidato funcional; no 1.0 GOLD.**

Base: `d2b309a49d6c332b864c7a2bd819aeac5c3f4b02`. Copia de seguridad: `backup/pre-definitive-20261206`. Integración: `integration/grimdark-definitive`. Se recuperan cambios seleccionados de #17/#19, sin fusionar sus regresiones de estilo ni sobrescribir main.

Se exige Quality correcto en el commit candidato antes de fusionar. Después de la fusión, el mismo workflow vuelve a validar y publica Pages. La URL debe mostrar `Grimdark Definitive 1.0.0-rc.8`; un cliente PWA antiguo debe cerrar sus pestañas para actualizar. La partida permanece en su clave v1 y se conserva una copia previa a la primera escritura RC8.

La evidencia local está en `docs/qa/`; las ejecuciones de Actions conservan las capturas completas en el artefacto `visual-qa`. Los resultados de la ejecución remota deben consultarse en Actions para el commit publicado. No se presenta una ejecución pendiente como exitosa.

No se declara completado el encargo integral: quedan ampliaciones de contenido y validaciones humanas, detalladas en la [matriz](docs/ACCEPTANCE-MATRIX.md). El contenido de esta candidata puede publicarse como RC8 si sus comprobaciones técnicas son satisfactorias, sin atribuirle una aceptación artística ni un acabado GOLD.
