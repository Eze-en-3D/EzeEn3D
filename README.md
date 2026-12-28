# Eze en 3D

Sitio web estatico simple publicado con GitHub Pages.

## Como esta publicado

- GitHub Pages sirve los archivos HTML, CSS, JS e imagenes directamente desde el repositorio.
- La pagina principal debe existir como `index.html` en la raiz del proyecto.
- Cada pagina interna debe estar en una carpeta con su propio `index.html`.
- Ejemplos de rutas:
  - `/` usa `index.html`.
  - `/calculadora/` usa `calculadora/index.html`.
  - `/contacto/` usa `contacto/index.html`.
- El archivo `CNAME` mantiene el dominio personalizado.
- `sitemap.xml` y `robots.txt` tambien viven en la raiz para que Google los pueda leer.

Las páginas 404 incluyen un redireccionamiento estático a su idioma cuando GitHub Pages sirve el fallback de una ruta inexistente con prefijo `/en/`, `/pt/` o `/ru/`. Las cuatro rutas explícitas `404.html` se excluyen para evitar bucles. El servidor Python de vista previa no aplica el fallback de GitHub Pages: validar allí las páginas 404 explícitas y verificar el fallback real después de una publicación autorizada.

## Sobre Node

Este proyecto no necesita un build de Node para publicarse en GitHub Pages.

Para probar la web en un servidor local:

```bash
npm run serve
```

La vista previa usa Node 24 en http://127.0.0.1:4173/ y sólo sirve páginas y recursos públicos. Para agregar un recurso de otro tipo, actualizá la lista de `scripts/serve.mjs` y su prueba.

## Validar antes de publicar

Con Node 24, regenerá después de cambiar HTML, CSS, JavaScript o traducciones. El control rápido también comprueba sintaxis, pruebas y archivos generados sin escribir en el árbol.

```bash
npm run build:locales
bash scripts/check.sh
```

Para reproducir la prueba de navegación de la PR, ejecutá `npm ci --ignore-scripts`, `npx playwright install chromium` y `npm run smoke`. Abre su propio servidor local y simula las salidas a la tienda y WhatsApp. La guía de [verificación](.claude/skills/verify/SKILL.md) detalla los recorridos.

`check` usa solo modulos incluidos en Node.js, no modifica archivos y termina con un codigo de error si encuentra problemas. Revisa enlaces y assets locales en HTML, CSS y el manifest; anclas y referencias ARIA; IDs duplicados; un H1 por pagina; canonical, idioma y hreflang segun `scripts/i18n-data.mjs`; y JSON-LD parseable con la URL y el idioma correctos de cada pagina indexable. Las paginas 404 no requieren JSON-LD y los archivos de verificacion de Google no se tratan como paginas de contenido. Se excluyen `dist/`, `node_modules/` y `.git/`.

En cada portada, tambien compara las preguntas y respuestas visibles de la FAQ con su `FAQPage` JSON-LD para detectar contenido estructurado desactualizado. Lee la pregunta del `summary > span` de cada `details.faq-item` y une los parrafos de `.faq-answer`; los enlaces de accion se validan por separado. No exige textos ni una cantidad fija de preguntas, y permite cambiar su orden. Al editar una respuesta, actualizar su traduccion y los datos de FAQ en `scripts/i18n-data.mjs`, regenerar los idiomas y volver a validar.

El unico ID que se admite generado por JavaScript es `mobile-menu`, bajo un contrato explicito en `scripts/check-site.mjs`: la pagina debe cargar `/site.js` y contener el boton con `aria-controls="mobile-menu"`, el encabezado y la navegacion compartida. Si se agregan otros destinos dinamicos, actualizar ese contrato con sus condiciones. Esta validacion es estatica; completar la revision abriendo la web en escritorio y movil para probar menu, enlaces de WhatsApp y formulario. No consulta servicios externos ni comprueba el envio real de formularios.

## Reglas para cambios futuros

- No reemplazar la pagina por una app que dependa de servidor.
- Mantener la home en `index.html`.
- Mantener cada pagina SEO importante como una ruta estatica con su propio `index.html`.
- Si se crea una pagina nueva que debe aparecer en Google, agregarla a `sitemap.xml`.
- Si se cambian valores o contenido de la calculadora, revisar `calculadora/index.html` y `site.js`.
- Mantener `styles.css` como hoja de estilos compartida.

## Calculadora para quienes tienen impresoras 3D

Es un recurso gratuito para estimar los costos de trabajos realizados con la propia impresora. No cotiza pedidos de clientes de Eze en 3D y no debe convertirse en un recorrido de captación comercial. Sus acciones principales son calcular, restaurar valores y consultar las instrucciones; no llevan a pedir un presupuesto ni muestran el WhatsApp flotante comercial.

La página abre directamente en los campos, sin bloque introductorio. Los valores iniciales son ejemplos editables. USD y EUR usan la compra de billetes del Banco Nación verificada el 20/10/2026: 1.495 ARS/USD y 1.680 ARS/EUR ([fuente](https://www.bna.com.ar/Personas/)). Se actualizan manualmente en `currencyData` de `site.js`; mantener la fecha, los valores y las traducciones de la FAQ sincronizados. Los resultados estiman costos de quien usa la herramienta. Mantener las fórmulas y revisar el resultado antes de modificar parámetros o su orden.

La medición incluye `page_audience=printer_resource` y `calculator_use` como uso de recurso. El resto del sitio usa `page_audience=commercial`. Analizar la calculadora por separado: una salida después de usar la herramienta no demuestra abandono de una consulta.

## Versiones por idioma

- La version principal en `/` siempre es español de Argentina.
- Ingles vive bajo `/en/`, portugues de Brasil bajo `/pt/` y ruso bajo `/ru/`.
- Cada version tiene HTML estatico, URL canonica propia, enlaces `hreflang` y un selector de idioma en el pie.
- Las traducciones y rutas se mantienen en `scripts/i18n-data.mjs`.
- Despues de modificar una pagina en español o una traduccion, ejecutar:

```bash
npm run build:locales
```

Ese comando actualiza las paginas localizadas y los archivos `sitemap.xml` de la raiz y de `public/`.

## Consultas y reseñas

- En portada, el desplazamiento vertical fija el ángulo de la pieza. Las flechas y el gesto horizontal cambian de modelo. El clic o toque abre el servicio.
- `public/modelos/visor.js` prepara la pieza seleccionada cuando la galería está a la vista o cerca de entrar. Usa una sola superficie WebGL 2 transparente en reposo y en movimiento. Cada archivo `.mesh` contiene geometría comprimida con gzip, normales y sombras precalculadas para ese recorrido. Si cambiás los ángulos de cámara, revisá que las caras visibles y la iluminación los cubran. Regenerá los idiomas para actualizar las versiones de los archivos.
- Probar un solo scroll con caché vacía y conexión limitada, desplazamientos cortos de ida y vuelta y cambio de modelo. El ángulo debe seguir el desplazamiento incluso si la carga termina después del gesto. Al detenerse, mover el mouse o salir de la galería no debe haber animación continua. Con movimiento reducido, ahorro de datos, conexión lenta detectada, equipos limitados o errores de carga se conserva la imagen WebP o PNG con su enlace.
- La tipografía Onest y su licencia están en `public/fonts/`.
- El formulario de contacto prepara una consulta para WhatsApp. Los archivos STL, 3MF, OBJ y las fotos se adjuntan dentro del chat; el sitio no los almacena. El envio por email sigue disponible como alternativa.
- La portada muestra extractos reales y una captura de la valoracion de Google verificada en octubre de 2026. No se actualiza automaticamente: al cambiar la valoracion o la cantidad de reseñas, revisar `index.html`, su mes de verificacion y las traducciones en `scripts/i18n-data.mjs`, y regenerar los idiomas. El enlace a Google siempre permite consultar las opiniones actuales.
- `build:locales` agrega una version basada en el contenido a `styles.css` y `site.js` para renovar la cache cuando cambian. Ejecutarlo tambien despues de editar estos archivos. La fecha `contentUpdated` del generador debe reflejar la ultima actualizacion del contenido para el sitemap.

## Precios de Tiendanube

Una vez incorporado a `main`, el flujo «Precios de Tiendanube» de GitHub Actions consulta la [categoría pública de lámparas](https://ezeen3d.mitiendanube.com/lamparas-veladores/) cada cuatro horas, a partir de las 00:17 de Argentina. Se puede adelantar con «Run workflow». La web sigue siendo estática. Ninguna visita genera consultas adicionales a la tienda. No requiere credenciales de Tiendanube.

- El lector identifica las ocho fichas por sus URL en `lampProducts` de `scripts/i18n-data.mjs`. Comprueba la oferta en ARS y las variantes disponibles. Excluye descuentos condicionados al medio de pago. Si no hay stock o los importes difieren entre variantes vendibles, omite el precio de ese modelo y conserva los enlaces.
- `scripts/lamp-prices.json` guarda los precios y la fecha argentina de la última revisión. El flujo regenera y verifica la portada y la colección en los cuatro idiomas. Sólo guarda cambios en esas ocho páginas y el archivo de precios si hay variaciones o cambia la fecha. Luego solicita la compilación de Pages desde la misma rama.
- Ante un error de red, moneda, estructura o una ficha faltante, el flujo falla sin publicar y conserva la última revisión válida. Si pasan tres días de calendario, el navegador oculta los precios. Sin JavaScript se conserva el HTML fechado. Revisar los errores en Actions si la tienda cambia su plantilla, categoría o enlaces.
- Para validar localmente usá `npm test` y `npm run sync:prices`. El segundo consulta el catálogo real, actualiza la copia local y ejecuta el generador y los controles del sitio. `npm run build:locales` y `npm run check` por separado siguen funcionando sin red.

## Medición y cambios de UX

- Clarity carga sólo en `ezeen3d.com.ar` y `www.ezeen3d.com.ar`. Las vistas locales y otras previsualizaciones no cargan el grabador ni envían eventos de producción.
- En Clarity, el filtro `site_version=catalogo_202612` identifica las páginas comerciales de este rediseño. Para comparar ubicaciones de WhatsApp, `cta_location=header_whatsapp` identifica el acceso que aparece en la cabecera al pasar el botón principal. Los accesos al menú móvil y el botón flotante de escritorio conservan `mobile_menu` y `floating_button`. Los filtros de Clarity agrupan sesiones.
- Los eventos de consultas, navegación y preguntas se gestionan en `site.js`. Abrir WhatsApp o la tienda mide el paso a ese canal; no confirma una venta ni un mensaje enviado. El éxito por email se registra después de la respuesta positiva del servicio.
- Los campos de contacto están enmascarados para Clarity. Los eventos no incluyen nombres, emails, texto libre ni URLs con consultas personales.
- La carga de GA4 debe usar el ID de medición verificado de la propiedad del negocio. No se configura un ID de ejemplo ni se supone que existen datos históricos sin acceder al informe correspondiente.
- Las preguntas frecuentes funcionan con HTML nativo, incluso sin JavaScript. El validador compara sus preguntas y párrafos visibles con los datos estructurados.
- Las reglas para conservar la publicación estática y no desplegar durante una revisión local están en `AGENTS.md`.

### GA4: clics comerciales y uso de la calculadora

`GA4_MEASUREMENT_ID` en `site.js` activa la etiqueta sólo en los dominios de producción. Con el valor vacío no se carga GA4. Cada página envía una sola vista automática y un contexto de evento: `page_audience` (`commercial` o `printer_resource`), `page_type` y `site_language`. La audiencia describe la página; no se guarda como atributo permanente de la persona.

| Evento | Qué registra | Audiencia |
| --- | --- | --- |
| `whatsapp_click` | Intento de abrir WhatsApp desde un enlace o una consulta preparada | `commercial` |
| `store_click` | Clic que lleva a Tiendanube | `commercial` |
| `calculator_use` | Cálculo válido al pedir el resultado | `printer_resource` |
| `calculator_reset` | Restauración de los valores de la herramienta | `printer_resource` |

Los eventos de formulario distinguen inicio, error, preparación de WhatsApp, intento de email y respuesta positiva del servicio. Preparar un mensaje no confirma su envío. Los nombres históricos `conversion_whatsapp`, `online_shop_click` y `conversion_store_visit` se conservan en Clarity y no se envían a GA4, para evitar duplicar clics.

Antes de activar el ID, revisar el flujo web en GA4 y desactivar los clics salientes y las interacciones con formularios de la medición mejorada. Esas detecciones automáticas duplicarían este seguimiento y podrían incluir la URL completa de un enlace de WhatsApp. Los eventos propios envían sólo categorías: nunca nombres, emails, consultas, archivos ni el contenido del mensaje. La URL de página se toma de la ruta canónica sin consulta ni fragmento, y la referencia se limita a su origen. Esta configuración no conserva parámetros UTM; una futura medición de campañas necesita una lista explícita de campos permitidos.

Registrar `page_audience`, `page_type`, `site_language` y `cta_location` como dimensiones personalizadas de ámbito **evento**. Para analizar consultas y tienda, filtrar por `page_audience=commercial`; para analizar la herramienta, usar `page_audience=printer_resource`. También aplicar ese filtro a las visitas usadas como denominador: no sumar las visitas a la calculadora al calcular la tasa de clic comercial. Ningún evento de la calculadora debe marcarse como evento clave comercial.

Para probar la propiedad real, abrir una URL de producción con `?analytics_debug=1` y revisar DebugView. El parámetro habilita el modo de prueba únicamente en esa visita y no se envía en la URL de página. Comprobar un solo `whatsapp_click` o `store_click` por acción y que las acciones de calculadora aparezcan con su audiencia propia. No enviar mensajes ni emails durante la comprobación. Los informes habituales y las dimensiones nuevas pueden tardar entre 24 y 48 horas en estar disponibles.
