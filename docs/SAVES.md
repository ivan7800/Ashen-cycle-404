# Guardados y actualización RC8

El esquema sigue siendo v1; la clave de progreso sigue siendo `ashen-cycle-404-v1`. Los guardados RC6.1 continúan en campaña original, sin corrupción ni reliquias obligatorias. `tests/fixtures/rc61-mid-combat.json` se generó ejecutando el motor del commit d2b309a49d6c332b864c7a2bd819aeac5c3f4b02: conserva terreno, equipo y un combate activo de Médium.

RC8 añade datos opcionales: `discoveries` (recetas descubiertas), `run.mode` (`fracture` o `endless`), `run.world` (versión 1, corrupción 0–100 y vuelta de la última ofrenda) y `run.relic` (una de tres reliquias). Las nuevas expediciones son opcionales. Un cliente anterior no puede interpretar una expedición nueva: exporta una copia antes de volver a una versión anterior.

Antes de la primera escritura con progreso ya existente se conserva su contenido exacto en `ashen-cycle-404-v1-pre-rc8`. La copia no se borra al actualizar. Exportar JSON sigue siendo la vía recomendada de traslado. Ante un error de lectura no se escribe nada hasta una acción explícita. Si necesitas recuperar la copia original, en las herramientas del navegador puedes leer esa clave; consérvala fuera del navegador antes de reemplazar datos.

Se rechazan identificadores inexistentes, coordenadas imposibles, objetos duplicados, combinaciones inconsistentes de modo/estado, valores fuera de límites, campos de contaminación de prototipos y JSON mayor de 1 MB. Los textos importados se escapan al presentarlos. No se permite ejecutar código en las copias.

La actualización PWA conserva un shell coherente por versión. Cierra todas las pestañas y ventanas instaladas del juego y vuelve a abrirlo para activar RC8; recargar una pestaña controlada puede conservar la versión anterior hasta que termine su ciclo. La caché no contiene la partida: actualizar sus recursos no elimina el almacenamiento local.
