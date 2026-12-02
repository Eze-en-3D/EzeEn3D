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

Ese comando abre un servidor local, pero no genera la web final. La web final son los archivos estaticos del proyecto, especialmente los `index.html` de la raiz y de cada carpeta.

## Validar antes de publicar

Despues de editar las paginas o traducciones, regenerar los idiomas y validar los archivos finales:

```bash
npm run build:locales
npm run check
```

`check` usa solo modulos incluidos en Node.js, no modifica archivos y termina con un codigo de error si encuentra problemas. Revisa enlaces y assets locales en HTML, CSS y el manifest; anclas y referencias ARIA; IDs duplicados; un H1 por pagina; canonical, idioma y hreflang segun `scripts/i18n-data.mjs`; y JSON-LD parseable con la URL y el idioma correctos de cada pagina indexable. Las paginas 404 no requieren JSON-LD y los archivos de verificacion de Google no se tratan como paginas de contenido. Se excluyen `dist/`, `node_modules/` y `.git/`.

En cada portada, tambien compara las preguntas y respuestas visibles de la FAQ con su `FAQPage` JSON-LD para detectar contenido estructurado desactualizado. Lee la pregunta del `summary > span` de cada `details.faq-item` y une los parrafos de `.faq-answer`; los enlaces de accion se validan por separado. No exige textos ni una cantidad fija de preguntas, y permite cambiar su orden. Al editar una respuesta, actualizar su traduccion y los datos de FAQ en `scripts/i18n-data.mjs`, regenerar los idiomas y volver a validar.

El unico ID que se admite generado por JavaScript es `mobile-menu`, bajo un contrato explicito en `scripts/check-site.mjs`: la pagina debe cargar `/site.js` y contener el boton con `aria-controls="mobile-menu"`, el encabezado y la navegacion compartida. Si se agregan otros destinos dinamicos, actualizar ese contrato con sus condiciones. Esta validacion es estatica; completar la revision abriendo la web en escritorio y movil para probar menu, enlaces de WhatsApp y formulario. No consulta servicios externos ni comprueba el envio real de formularios.

## Logo y variantes

`logo.svg` es la versión vectorial en color para fondos claros. En el encabezado oscuro se usa `public/brand/logo-on-dark.svg`; `public/brand/logo-mono.svg` permite una reproducción monocromática con `currentColor` al insertarlo como SVG. Conservar el espacio libre y las proporciones del símbolo, sin recortarlo ni estirarlo.

La construcción compartida está en `scripts/brand-geometry.mjs`: hombros de 30°, remates redondos tangentes y dos cintas inferiores con la misma curva. La separación vertical es de 9 unidades en la versión general y 11 en la compacta para favicons; el espesor de las cintas es 16 y 17, respectivamente, sobre un lienzo de 128. Cambiar esta fuente y regenerar todas las variantes juntas; `build:brand` sobrescribe los SVG exportados. Dejar alrededor del símbolo un margen libre mínimo de un octavo de su ancho. La lámina `public/brand/logo-preview.png` muestra versiones, escala y aplicación en el encabezado.

`npm run build:brand` genera los PNG, el kit de favicons y la tarjeta social de 1200 × 630 a partir de los vectores. Para generarlos localmente requiere ImageMagick 7 (`magick`), `zip` y la fuente Inter instalada en pesos 400 y 700 para la tarjeta; el sitio publicado sirve los archivos resultantes sin esas dependencias. Los favicons usan una composición compacta y los iconos instalables conservan margen para sus recortes. Después, ejecutar `npm run build:locales` y `npm run check`. El generador de idiomas agrega versiones por contenido al logo del encabezado, los favicons y el manifest para renovar la caché. La tarjeta social general vive en `public/brand/social-card.png`; la tienda conserva su foto de producto.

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

- El formulario de contacto prepara una consulta para WhatsApp. Los archivos STL, 3MF, OBJ y las fotos se adjuntan dentro del chat; el sitio no los almacena. El envio por email sigue disponible como alternativa.
- La portada muestra extractos reales y una captura de la valoracion de Google verificada en octubre de 2026. No se actualiza automaticamente: al cambiar la valoracion o la cantidad de reseñas, revisar `index.html`, su mes de verificacion y las traducciones en `scripts/i18n-data.mjs`, y regenerar los idiomas. El enlace a Google siempre permite consultar las opiniones actuales.
- `build:locales` agrega una version basada en el contenido a `styles.css`, `site.js` y los recursos compartidos de marca para renovar la cache cuando cambian. Ejecutarlo tambien despues de editar estos archivos. La fecha `contentUpdated` del generador debe reflejar la ultima actualizacion del contenido para el sitemap.

## Medición y cambios de UX

- Clarity carga sólo en `ezeen3d.com.ar` y `www.ezeen3d.com.ar`. Las vistas locales y otras previsualizaciones no cargan el grabador ni envían eventos de producción.
- Los eventos de consultas, navegación y preguntas se gestionan en `site.js`. Abrir WhatsApp o la tienda mide el paso a ese canal; no confirma una venta ni un mensaje enviado. El éxito por email se registra después de la respuesta positiva del servicio.
- Los campos de contacto están enmascarados para Clarity. Los eventos no incluyen nombres, emails, texto libre ni URLs con consultas personales.
- La carga de GA4 debe usar el ID de medición verificado de la propiedad del negocio. No se configura un ID de ejemplo ni se supone que existen datos históricos sin acceder al informe correspondiente.
- Las preguntas frecuentes funcionan con HTML nativo, incluso sin JavaScript. El validador compara sus preguntas y párrafos visibles con los datos estructurados.
- Las reglas para conservar la publicación estática y no desplegar durante una revisión local están en `AGENTS.md`.
