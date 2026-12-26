# Especificación del producto: Shelf Current — E-commerce

> Extracto del plan maestro. Describe la versión de producción objetivo. El prototipo implementa solo una parte; consulte la sección *Estado* del README.

**Slug:** `shelf-current`. **MVP:** tienda conceptual de objetos para el hogar, con administración y checkout de prueba.

- Catálogo 12 productos ficticios, variantes, filtros, búsqueda, ficha, carrito, dirección de prueba, envío tarifa fija, pedido, stock, panel de pedidos y catálogo. Medusa admin para gestión; personalizar marca de tienda, no reconstruir administración completa. Confirmación de pedido sin cobro real.
- Arquitectura: Next.js/TS + Tailwind; Medusa (módulos Product/Cart/Order/Inventory/Customer/Payment), PostgreSQL, Redis cuando requerido por despliegue, almacenamiento S3 privado con URLs temporales o recursos de catálogo públicos. Usar provider de pago manual/test compatible, sin tarjeta real. Server-side secretos, acceso admin separado. Store API y Admin API nativas; no copiar motor Medusa.
- Datos: entidades Medusa; no definir duplicados. Moneda y región explícitas; 12 productos, 3 categorías, varias variantes y stock inicial. Totales e inventario calculados en servidor.
- Identidad: `#233E64`, `#E3E8F0`, `#8297B2`, `#D2B89A`, `#FFFFFF`; DM Sans + Instrument Serif. Wordmark editorial, fotografía de producto original/licenciada y composición aireada.
- Aceptación: agregar variante, cambiar cantidad, recalcular total, completar pedido de prueba, consultar pedido y ajustar stock según flujo; no vender stock inexistente; visitante sin acceso admin; pantalla pequeña usable.
- Excluye: marketplace, pagos reales, impuestos/facturación fiscal, logística real, multi-moneda operativa.



