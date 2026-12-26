# ADR 0002: Medusa como motor de comercio

- **Estado:** Aceptada como diseño; no implementada.
- **Fecha:** 2026-12-26

## Contexto

El prototipo calcula carrito, totales, stock y pedidos en el navegador ([ADR 0001](0001-concept-store.md)). Eso basta para mostrar el recorrido, pero no es una tienda: el cliente puede alterar su propio estado y no hay pedido que otra persona pueda consultar. La especificación pide, para producción, módulos de Product, Cart, Order, Inventory, Customer y Payment sobre PostgreSQL, con administración personalizada con la marca y sin reconstruir una administración completa, y prohíbe copiar el motor.

La decisión es qué motor sostiene esos módulos.

## Opciones consideradas

| Opción | A favor | En contra |
|---|---|---|
| **Medusa** (Node.js y TypeScript) | Módulos de comercio nativos (catálogo, carrito, pedido, inventario, cliente, pago, autenticación) con API de tienda y de administración; la misma pila que la tienda web, así que el equipo escribe un solo lenguaje; administración incluida; código abierto y autoalojable | Hay que operar un servidor propio con PostgreSQL y, en producción, Redis; el diseño de los flujos de trabajo de Medusa se aprende; los comportamientos dependen de la versión |
| **Shopify** (plataforma alojada, tienda con Hydrogen) | No hay servidor que operar; pagos, impuestos y administración listos | El catálogo, los pedidos y los clientes viven en el servicio del proveedor; la especificación pide arquitectura propia con PostgreSQL; se paga una suscripción y comisiones; la personalización de la administración depende de lo que el proveedor permita |
| **Saleor** (API GraphQL en Python) | Plataforma de comercio completa con panel de administración y aplicaciones extensibles | Otra pila (Python) para el servidor y GraphQL como única interfaz; separa el lenguaje del servidor del de la tienda web |
| **Vendure** (Node.js y TypeScript, GraphQL) | Misma pila que la tienda; marco modular para casos complejos, incluido comercio entre empresas y varios canales | GraphQL como interfaz principal; el alcance previsto (una tienda sencilla) usa poco de su flexibilidad |
| **Construir a medida** | Control total y sin dependencias | Reescribe carrito, impuestos, inventario, pedidos y administración; cada una es una fuente de errores de dinero y de stock; contradice la especificación |

## Decisión

1. Usar **Medusa** como motor de comercio y consumir sus módulos a través de su API de tienda y de administración. No se copia ni se modifica su código.
2. Usar los módulos nativos para catálogo, carrito, pedido, inventario, cliente, pago y autenticación. Lo que Medusa ya define no se vuelve a modelar.
3. Personalizar la administración con la marca de la tienda en lugar de construir una propia.
4. Fijar la versión de Medusa y revisar las notas de cada versión antes de actualizar, porque comportamientos que esta documentación da por hechos dependen de ella (por ejemplo, la moneda del carrito se deriva de su región desde la versión 2.21).
5. En producción, configurar los módulos de infraestructura (caché, bus de eventos, motor de flujos y bloqueos) con Redis, como documenta Medusa, cuando el despliegue lo requiera ([hoja de ruta](../ROADMAP.md), fase 5).

## Consecuencias

- La tienda deja de calcular y guardar el estado comercial; la fase 2 retira esa lógica del navegador.
- Hay que alojar un proceso Node persistente, PostgreSQL y, después, Redis. El costo operativo es mayor que el de una plataforma alojada y a cambio los datos son propios.
- Las extensiones se escriben como módulos y flujos de Medusa. Quien mantenga la tienda debe conocer ese modelo.
- Cambiar de motor más adelante exigiría migrar catálogo, clientes y pedidos; por eso la tienda web habla con la API detrás de una capa propia y valida las respuestas con Zod.

## Verificación

- Fase 1: el catálogo de doce productos se sirve desde Medusa y una prueba de contrato falla si cambia la forma de la respuesta.
- Fase 2: los criterios de aceptación de la [especificación](../SPEC.md) pasan sin lógica de carrito, de totales ni de inventario escrita en la tienda.
- Cada actualización de versión de Medusa vuelve a ejecutar las pruebas de contrato y de concurrencia.

## Referencias

- Medusa, módulos de infraestructura de producción: [docs.medusajs.com/learn/deployment/general](https://docs.medusajs.com/learn/deployment/general).
- Medusa, ciclo de vida de las reservas de inventario: [docs.medusajs.com/resources/commerce-modules/inventory/reservations-lifecycle](https://docs.medusajs.com/resources/commerce-modules/inventory/reservations-lifecycle).
- Vendure: [vendure.io](https://vendure.io/). Saleor: [saleor.io](https://saleor.io/). Shopify Hydrogen: [shopify.dev/docs/storefronts/hydrogen/products](https://shopify.dev/docs/storefronts/hydrogen/products).
