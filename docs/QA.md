# Shelf Current · resultados de revisión

> Registro histórico de la revisión del prototipo. Menciona maquetas estáticas, capturas y pruebas de revisión que pertenecen al repositorio de portafolio y no se incluyen aquí; las pruebas de este repositorio están en `tests/` y se describen en el README.

Fecha de pruebas: 30 noviembre 2026. Entorno local, datos ficticios y sin publicación. Las capturas de navegador se guardan en `captures/`. El flujo de prueba está en `tests/ui.mjs`; desde esta carpeta se ejecuta `node tests/ui.mjs`, con el servidor local iniciado como indica README.

## Ejecutado

- Chromium: navegación y recorrido de catálogo, filtros, bolsa y checkout simulado en 360, 390, 430, 768, 1440 y 1920 px. También pasó el fallback sin JavaScript y la apertura de ficha en Firefox a 390 px.
- `node tests/extra.mjs`: navegación con teclado, cierre con Escape, axe del modal de producto y límite de seis unidades por variante pasaron. Una carga local aislada hasta `networkidle` tomó 853 ms; no representa rendimiento de producción.
- Revisión visual de la portada de escritorio y ficha móvil renderizadas realmente.
- axe automático en inicio, ficha de producto y bolsa, a 390 y 1440 px: sin infracciones detectadas en esas vistas. El análisis automático es parcial y no equivale a una certificación de accesibilidad.
- Se corrigieron contrastes de textos secundarios y la duplicación de regiones `banner` observadas durante la revisión.

## Pendiente o limitado

- Comprobar WebKit, lector de pantalla y dispositivos físicos.
- No se han probado pagos, entregas, backend, panel de administración ni concurrencia: no existen en esta fase. Un pedido local no es una venta real.
- Las doce ilustraciones actuales son conceptuales; faltan fotografías reales o licenciadas si se quisiera una tienda productiva.
- La simulación guarda datos en el navegador y no es aislamiento multiusuario ni control de inventario de producción.

## Nueva revisión visual · 1 diciembre 2026

`CHROMIUM_PATH=/usr/bin/google-chrome node tests/ui.mjs`: aprobó seis anchuras (360–1920 px), filtro, variantes, bolsa y checkout simulado; fallback sin JS y Firefox móvil. `CHROMIUM_PATH=/usr/bin/google-chrome node tests/extra.mjs`: teclado, axe en ficha y límite de stock ficticio. Las capturas se generan automáticamente; revisión física, lector de pantalla y WebKit siguen pendientes.

Se agregó consulta local de pedidos simulados. `CHROMIUM_PATH=/usr/bin/google-chrome node tests/orders.mjs` verificó detalle de artículos, importe y persistencia tras recarga. La vista no es un panel de administración protegido ni crea pedidos reales.

Se añadió un estudio local de existencias por variante, con instrucciones y errores específicos. `tests/catalog-study.mjs` verificó seis anchos, persistencia, límites de stock y bolsa, axe en 390 y 1440, y recorrido en Firefox; `tests/ui.mjs`, `tests/orders.mjs` y `tests/extra.mjs` volvieron a pasar. Se revisaron las capturas de escritorio y móvil. La interfaz no concede permisos ni sustituye al panel de Medusa de la arquitectura futura.

## WebKit automatizado · 1 diciembre 2026

`tests/webkit-front.mjs` comprobó búsqueda de objeto, detalle y adición a la bolsa en 390 y 1440 px, ausencia de desbordamiento y errores de página, y axe en 390 sin infracciones automáticas. `tests/webkit-depth.mjs` comprobó una alternativa visible sin JavaScript en 390. El navegador WebKit de Playwright se ejecutó con bibliotecas aisladas en `/tmp`; ver `09-qa/validacion-webkit.md`. Son pruebas puntuales en WebKit automatizado, no una prueba de Safari en dispositivo físico ni una certificación.

## Revisión bilingüe · 1 diciembre 2026

`tests/shelf-language.mjs` comprobó siete anchos de 320 a 1920 px, navegación móvil, filtros, búsqueda en español, las doce ilustraciones, ficha de variantes y axe automático en la página y ficha a 390 y 1440 px. En Chromium comprobó bolsa, cantidades, existencias, aviso de cambios sin guardar, conservación de filtro y variante entre idiomas, checkout con datos ficticios, totales, pedido de demo y que los campos de prueba no se almacenan. Verificó ausencia de solicitudes externas en el recorrido instrumentado y selector sin JavaScript. Firefox y WebKit automatizados comprobaron filtros, selección de variante y conservación de la bolsa al cambiar idioma. `tests/test_shelf_translation.py` comprobó generación reproducible y rechazo de textos o etiquetas sin traducción. Las capturas de `captures/spanish-390.webp` y `captures/spanish-1440.webp` incluyen los doce gráficos locales.

La interfaz sigue siendo una simulación: no procesa pedidos, pagos ni entregas, y el estudio de existencias no es una administración protegida. Faltan revisión editorial, lector de pantalla y dispositivos físicos.

Se repitió el recorrido español con cantidades y una sesión que simula bloqueo de almacenamiento: el selector avisa antes de descartar la bolsa, las existencias o los pedidos guardados solo en memoria. Tras el ajuste visual volvieron a pasar `tests/ui.mjs`, `tests/orders.mjs`, `tests/catalog-study.mjs` y `tests/extra.mjs` en inglés. Las capturas de página completa fuerzan la carga de las ilustraciones antes de registrarse; el sitio conserva su carga diferida durante el uso normal.

`tests/shelf-case-links.mjs` verificó los enlaces equivalentes en Astro y el portal. Se regeneraron las portadas; `npm run check` terminó sin errores ni avisos, `npm run build` generó 94 páginas y `tests/static-build.mjs` comprobó la salida compilada.

## Frontend Next.js independiente · 1 diciembre 2026

La aplicación se revisó con capturas reales de escritorio y móvil en `app-next/evidence/`. Pasaron lint, tipos y build con Next.js 16.4.6; `npm audit --audit-level=high` informó cero vulnerabilidades y `npm ci --dry-run` terminó correctamente en la ejecución local. Se conserva una plantilla CI para un repositorio independiente; no se ejecutó en GitHub.

`app-next/tests/domain.mjs` comprobó catálogo, variantes, límite de stock, centavos, envío, duplicados y validación de datos persistidos. `npm test` sobre la compilación en 4329 verificó en Chromium siete anchos (320/360/390/430/768/1440/1920), filtros, ficha, selección de variante, bolsa, formulario, pedido e historial. Axe automático no detectó infracciones en la página principal, ficha y bolsa a 390/1440. Comprobó que nombre, correo y dirección de prueba no se guardan, y que el stock cambia en el ejemplo. La prueba adicional comprobó variantes enlazadas, cambio de idioma y recarga, validación y agotamiento, confirmación de cambios sin guardar, advertencia de otra pestaña dentro del diálogo, almacenamiento bloqueado o incompatible y catálogo sin JavaScript. Firefox y WebKit automatizados verificaron variante, bolsa, cambio de idioma y Escape. `tests/shelf-language.mjs` volvió a verificar la propuesta estática previa y su enlace de portafolio actualizado.

Las pruebas automatizadas no sustituyen revisión editorial, lector de pantalla, tacto o hardware físico. El aviso entre pestañas no garantiza atomicidad; los pedidos, precios y existencias son ficticios. No existe Medusa, cobro, envío ni cuenta comercial.

Después se verificó también la confirmación al cambiar de objeto o variante con existencias sin guardar, y se repitieron los recorridos de estado sobre la última compilación. El enlace desde la ficha principal se comprobó en ambos idiomas; la compilación estática no contiene URL locales.

## Rediseño editorial en Next.js · 2 diciembre 2026

El rediseño incorpora fotografías de referencia de Pexels con fuentes individuales y licencia documentadas en `app-next/docs/licenses.md` y en `/es/credits`. Las imágenes se almacenan localmente y se optimizaron en WebP. El hero, las secciones editoriales y la ficha se inspeccionaron en Chromium a 1440 y 390 px; capturas de los primeros viewports y del ambiente en `app-next/evidence/editorial-*.png`. La fotografía del ambiente y las fichas del espejo y la lámpara proceden de la misma imagen. No se presentan las fotografías como objetos realmente disponibles, ni los recortes como ángulos adicionales.

La interfaz incluye catálogo fotográfico, filtros, dos recortes por ficha, variantes conceptuales, un modelo 3D interactivo opcional para Still Vessel, puntos interactivos en el ambiente, favoritos y moodboard ordenable persistido en este navegador, y bolsa lateral con revisión previa del pedido simulado. El modelo es una interpretación geométrica y no una réplica exacta. El movimiento de entrada utiliza desplazamiento nativo y respeta movimiento reducido; el 3D se carga a demanda y tiene alternativa si WebGL no está disponible.

En la revisión local pasaron lint, TypeScript y compilación de producción. Chromium comprobó 320, 360, 390, 430, 768, 1440 y 1920 px: filtros, variantes, bolsa, checkout, pedidos e historial; axe automático no detectó infracciones en inicio, ficha y bolsa a 390 y 1440 px. También pasaron las comprobaciones de persistencia, cambios sin guardar, otras pestañas, almacenamiento bloqueado o corrupto y lectura sin JavaScript. Firefox y WebKit automatizados comprobaron variante, bolsa, idioma y cierre con Escape; para WebKit se usó el lanzador aislado descrito en `09-qa/validacion-webkit.md`. `app-next/tests/experience.mjs` comprobó persistencia y orden de favoritos, puntos del ambiente, recortes, control de la vista 3D y retorno a la foto.

Las pruebas automáticas y capturas no sustituyen evaluación con lectores de pantalla, dispositivos físicos o hardware gráfico variado. No hay backend comercial, pagos, pedidos reales, envíos ni inventario real; los precios y variantes son ficticios, y los materiales y dimensiones no están especificados. La persistencia en `localStorage` no ofrece transacciones atómicas entre pestañas.

## Galerías fotográficas y ampliación · 2 diciembre 2026

Se sustituyó la presentación de productos por fotografías locales en WebP; la aplicación Next no usa las ilustraciones SVG de producto. Cada ficha ofrece entre tres y cinco vistas proporcionales, con miniaturas, cambio al pasar el cursor o enfocar y ampliación mediante diálogo nativo. La ampliación ofrece controles de tamaño, desplazamiento, arrastre con ratón, operación con teclado y cierre con Escape. Las vistas de un mismo archivo están identificadas como recortes o contexto, no como fotografías nuevas; los créditos enlazan la fuente de cada toma.

Se seleccionaron series del mismo objeto para Square Tray, Form Vase, Desk Light, Dune Bowl, Serving Bowl y Table Pitcher: tres fotografías distintas por pieza. Table Mirror, Field Lamp y Wall Sconce tienen dos; Still Vessel, Morning Carafe y Round Light tienen una. Faltan nueve tomas autorizadas para que los seis últimos alcancen el mínimo de tres fotos distintas por producto. Cinco imágenes adicionales se enlazan directamente a su archivo de Pexels cuando no se pudo verificar por separado una página de autor; la procedencia y licencias se detallan en `app-next/docs/licenses.md`. Todas son referencias para productos ficticios.

Pasaron `npm run lint`, `npm run typecheck`, `npm run build` y `npm test` con el lanzador local de WebKit. Chromium comprobó los recorridos de tienda en 320, 360, 390, 430, 768, 1440 y 1920 px. `tests/gallery.mjs` verificó las doce galerías y sus recursos, el cambio de toma, los créditos, el tamaño efectivo de la imagen ampliada y el desplazamiento, el retorno del foco y axe en 390 y 1440 px. Firefox y WebKit automatizados probaron galería y ampliación móvil, incluido Escape. Las capturas están en `app-next/evidence/gallery-*.png`; no se ha probado lector de pantalla ni dispositivos físicos.

## Galerías fotográficas completas · 2 diciembre 2026

Se actualizaron seis fichas con series de Pexels y cada una de las doce fichas presenta cinco vistas: tres archivos de fotografías distintas y dos recortes de la primera. Se documentaron las fuentes en `app-next/docs/licenses.md` y se mantuvo el aviso de tienda y precios ficticios. La fotografía de ambiente es la misma que incluye Still Vessel y Morning Carafe; se comprobó visualmente en 390 y 1440 px que los puntos señalan las piezas. El modelo 3D se adaptó a la nueva silueta y continúa indicado como conceptual. Wall Sconce aparece en tomas ambientales, no como fotografía de estudio de detalle; ninguna variante tiene fotografía individual verificada.

Verificación realizada: `npm run typecheck`, `npm run lint` y `npm run build`, aprobados. `WEBKIT_EXECUTABLE_PATH=/tmp/kinetic-webkit-uy1Ksz/run-webkit.sh npm test`: aprobó las pruebas de dominio y flujos; Chromium en siete anchuras, Firefox y WebKit; las doce galerías en 390 y 1440 px con al menos tres fuentes fotográficas, carga de imágenes, controles, zoom y auditoría axe; navegación por teclado; puntos del ambiente y modelo 3D opcional. La primera ejecución sin el ejecutable auxiliar de WebKit se detuvo por una biblioteca del sistema ausente; la ejecución con el auxiliar terminó correctamente. No se probaron dispositivos físicos ni lector de pantalla.

## Ampliación de tienda y panel · 2 diciembre 2026

Se implementaron rutas ES/EN para Moodboard Studio, cuenta local y panel separado. El estudio permite crear varios tableros, posicionar y rotar objetos con puntero o controles, incluir muestras de color, consultar un presupuesto ficticio, exportar PNG y añadir la composición completa a la bolsa mediante una única actualización validada. IndexedDB comprueba la revisión dentro de una transacción; el estado comercial sigue en `localStorage` con detección optimista de cambios entre pestañas.

Se añadieron filtros y búsqueda con sugerencias, cuadrícula/lista, vista rápida, comparador, artículos relacionados y variantes en Shop the Room. El panel gestiona productos ficticios creados por el usuario, colecciones, códigos de descuento, stock y estados simulados; el reporte se deriva de pedidos de muestra y exporta CSV. La biblioteca multimedia muestra referencias existentes y sus créditos. El checkout conserva descuentos, impuestos y entrega de ejemplo en el pedido y genera un PDF local; la cuenta guarda un perfil ficticio opcional, favoritos, vistas, pedidos y solicitudes de devolución simuladas. Los productos iniciales y fotografías siguen siendo referencias ficticias, y el panel no tiene autenticación.

Resultados: `npm run typecheck`, `npm run lint` y `npm run build` aprobados. `WEBKIT_EXECUTABLE_PATH=/tmp/kinetic-webkit-uy1Ksz/run-webkit.sh npm test` aprobó dominio, compra, galerías, estudio, cuenta y administración, incluyendo Chromium en 320–1920 px, Firefox y WebKit. Se verificó creación/edición/duplicación/archivo de productos, colecciones, cambios de promoción sin alterar pedidos previos, exportaciones PNG/PDF/CSV, conservación de nombres y precios de pedido, compatibilidad con datos previos y bloqueo de sobrescritura de tableros en dos pestañas. Después de añadir la biblioteca multimedia se ejecutó `node tests/admin-accessibility.mjs`: ocho secciones del panel a 390 y 1440 px sin violaciones axe ni desbordamiento horizontal. Las capturas de prueba se encuentran en `app-next/evidence/studio-390.png`, `studio-1440.png`, `admin-products-390.png` y `admin-products-1440.png`.

Límites: no se hizo prueba con lector de pantalla ni dispositivos físicos. No hay procesamiento de pagos, logística o autenticación real. Los doce productos iniciales permanecen definidos en código; la administración edita los productos creados en la demo. El 3D es conceptual y no hay modelos adecuados ni implementación de AR. El detalle del alcance pendiente está en `app-next/docs/implementation-plan.md`.

Verificación adicional después de ampliar el catálogo local: `WEBKIT_EXECUTABLE_PATH=/tmp/kinetic-webkit-uy1Ksz/run-webkit.sh node tests/catalog-cross-browser.mjs` aprobó creación de producto, aparición en tienda y recarga de la ficha en Firefox y WebKit móviles. Los resultados de ese test y de accesibilidad del panel se ejecutaron por separado después de la batería completa.
