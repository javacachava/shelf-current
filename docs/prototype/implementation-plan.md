# Shelf Current — ampliación local por fases

Referencia: especificación entregada por el propietario el 2 de diciembre de 2026. Este documento distingue funcionalidades realizadas de las que aún requieren trabajo. La versión es una demo local; no es una plataforma de comercio lista para producción.

## 1. Tienda y compra de demostración

Implementado: fotografías de referencia licenciadas, fichas, filtros de categoría, precio, variante conceptual y disponibilidad, búsqueda con sugerencias, orden por precio, cuadrícula/lista, vista rápida, favoritos, carrito, checkout invitado, elección de entrega e impuesto de muestra, códigos de descuento de demostración configurables (incluye `CURRENT10`), totales en centavos, confirmación, historial y PDF real generado localmente. La cuenta local guarda explícitamente datos de ejemplo, favoritos, historial, solicitudes de devolución y piezas vistas; puede repetirse un pedido completo si hay existencias. No se recopilan datos de pago.

Pendiente: filtros de materiales y colores con datos verificables, orden por popularidad/novedad sustentado en datos, paginación, gestión de múltiples direcciones, valoraciones ficticias correctamente rotuladas, información de cuidados, medidas y envío cuando existan datos fiables. Las fotografías no demuestran materiales, medidas ni variantes; no se inventaron.

## 2. Administración de demostración

Implementado: ruta independiente, resumen calculado a partir de pedidos y stock locales, creación, edición, duplicación, archivo y restauración de productos ficticios; edición de existencias por variante, creación y edición de colecciones conectadas al catálogo, gestión local de códigos y porcentajes de descuento, biblioteca de referencias fotográficas con enlaces a sus fuentes, lista de pedidos con estados simulados compartidos con la cuenta y reporte de unidades e importes brutos con exportación CSV. Cada producto creado usa una fotografía licenciada existente como referencia y una variante conceptual; aparece en la tienda y puede comprarse en la simulación. El panel es deliberadamente abierto y no tiene autenticación. No se presentan visitantes o conversión inventados.

Pendiente: gestión administrativa de clientes y devoluciones, campañas y promociones avanzadas, edición de contenidos y carga de nuevos recursos multimedia, reportes de rentabilidad y configuración general. Los códigos y las opciones de checkout son solo ejemplos locales, no un sistema de marketing comercial. Los doce productos iniciales están definidos en código; los productos creados se conservan localmente y no hay backend ni administración comercial.

## 3. Experiencias diferenciales

Implementado: Shop the Room con variantes y botón de carrito; comparador de hasta tres objetos; Moodboard Studio con múltiples tableros, fotos y colores, movimiento por puntero y controles de teclado, escala, rotación, presupuesto, exportación PNG y adición conjunta al carrito. Los tableros usan IndexedDB con comprobación transaccional de revisión para evitar sobrescribir cambios de otra pestaña. El 3D de Still Vessel es una interpretación procedural, con rotación, zoom, color conceptual, control de luz y restauración.

Pendiente: configuración integral de materiales/tamaños y precio, guardado de variantes configuradas, reordenación explícita de capas, biblioteca GLB/GLTF y realidad aumentada. No se afirma que el 3D sea una réplica ni se muestran dimensiones inventadas. Para AR se requieren modelos adecuados y pruebas en dispositivos compatibles.

## 4. Seguridad y producción

El perfil, las devoluciones y los estados de pedido son simulaciones locales, no identidad, permisos ni logística. El estado comercial permanece en `localStorage` con detección optimista de cambios; las operaciones de la bolsa dentro de una pestaña son de una sola actualización, pero `localStorage` no ofrece transacciones entre pestañas. Los tableros usan IndexedDB independiente. No se sincronizan dispositivos ni hay respaldo automático. Los datos pueden perderse al limpiar almacenamiento del navegador. La migración a un backend transaccional, control de acceso real y una plataforma de comercio requiere diseño y verificación adicionales antes de cualquier publicación.
