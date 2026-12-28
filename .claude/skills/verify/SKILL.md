---
name: verify
description: Validar un cambio de la web estática de Eze en 3D sin publicar ni enviar consultas.
---

1. Definí el resultado observable. Para un error recurrente, reproducilo con una prueba y verificá que falle antes del arreglo.
2. Usá Node 24. Para cambios de contenido, estilos, JavaScript o traducciones, ejecutá `npm run build:locales` y revisá el diff generado. Ejecutá `bash scripts/check.sh` sin sincronizar precios en vivo.
3. Instalá con `npm ci --ignore-scripts` y `npx playwright install chromium` en una copia de prueba. Ejecutá `npm run smoke`. La prueba levanta su servidor, intercepta salidas y comprueba navegación, apertura y cierre de FAQ, consulta, tienda y cálculo a 390 y 1440 px.
4. Para cambios visuales ejecutá `npm run serve` y revisá en http://127.0.0.1:4173/ las rutas afectadas, foco, desplazamiento, desbordes y cambios de idioma. No envíes mensajes ni uses analítica real. Cerrá el servidor que iniciaste.
5. Hacé revisar el diff con REVIEW.md. Indicá qué ejecutaste y qué no pudiste comprobar. Conservá la vista previa sin publicar.
