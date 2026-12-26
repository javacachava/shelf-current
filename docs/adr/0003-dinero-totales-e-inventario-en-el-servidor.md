# ADR 0003: dinero, totales e inventario en el servidor

- **Estado:** Aceptada como diseño; no implementada.
- **Fecha:** 2026-12-26

## Contexto

En el prototipo, `quote` calcula el total en el navegador y `localStorage` guarda el stock y los pedidos. Funciona porque todo es una demostración con datos ficticios. En una tienda real habría dos fallos que ninguna prueba de interfaz puede evitar:

- Quien controla el navegador controla el importe y las existencias que ve el código. Un total calculado en el cliente no es una garantía.
- Dos compradores de la última unidad en pestañas o dispositivos distintos no comparten estado. `localStorage` no ofrece transacciones entre pestañas, así que el prototipo solo detecta el cambio de forma optimista.

La especificación pide que los totales y el inventario se calculen en el servidor, con moneda y región explícitas, y que no se venda stock inexistente.

## Opciones consideradas

| Opción | A favor | En contra |
|---|---|---|
| **Servidor como única autoridad**: la tienda web muestra lo que el servidor calcula | No hay dos cálculos que puedan divergir; el cliente no puede alterar un importe | Cada cambio de cantidad o dirección es una petición; hay que mostrar estados de carga |
| Cliente calcula y el servidor valida | Respuesta inmediata en la interfaz | Dos implementaciones del mismo cálculo: tarde o temprano difieren en un redondeo y el cliente ve un total que el servidor rechaza |
| Cliente calcula y el servidor confía | Es la más sencilla | Inaceptable: cualquiera puede enviar el importe que quiera |

Para el inventario, la comparación es entre descontar al registrar el pedido sin reserva (admite una carrera entre dos compradores), reservar al completar el carrito (lo que hace Medusa) y reservar al agregar a la bolsa (aparta stock para carritos abandonados).

## Decisión

1. **El servidor es la única autoridad** de precios, descuentos, impuestos, envío y totales. La tienda web nunca envía importes: envía variantes, cantidades, dirección y método de envío.
2. **Dinero como entero** en la unidad menor de la moneda. La moneda de un carrito la fija su región; al crear el carrito no se envía `currency_code` y se deja que la región lo determine, porque Medusa rechaza una moneda distinta de la de la región.
3. **Inventario con reservas de Medusa.** Se activa la gestión de inventario en las veinticuatro variantes. Medusa crea la reserva al completar el carrito, en la ubicación del canal de venta, y la cantidad disponible es la existente menos la reservada. No se reserva al agregar a la bolsa, para no apartar stock a carritos abandonados.
4. **Concurrencia probada.** Antes de dar la fase 2 por terminada, una prueba lanza veinte compras simultáneas de la última unidad y exige un solo pedido; las demás reciben el carrito con el error. En producción, los módulos de infraestructura de Medusa incluyen un módulo de bloqueos con proveedor Redis; se habilita si la prueba o las mediciones lo requieren.
5. **Finalización de una sola vez.** La tienda decide por el tipo de respuesta a la finalización (pedido o carrito con error), borra el identificador del carrito cuando recibe un pedido y deshabilita el botón mientras la petición está en curso. Una prueba comprueba que completar dos veces el mismo carrito no genera dos pedidos; no se asume el comportamiento.
6. **El prototipo como referencia de pruebas.** Los casos de `lib/domain.ts` (descuento del 10 por ciento, impuestos de 0, 5 y 10 por ciento, envío fijo de 600 centavos) se reutilizan como casos esperados del servidor cuando su configuración sea equivalente.

## Consecuencias

- La interfaz necesita estados de carga y de error para cada cambio del carrito, y mensajes claros cuando falta stock al completar.
- Como la reserva se crea al completar el carrito, un carrito sin completar no aparta stock, y dos compradores pueden ver disponible la misma unidad hasta que uno complete su pedido. Es el comportamiento deseado, y la prueba de concurrencia verifica que el segundo reciba el error y no un pedido.
- El cálculo de `quote` y el estado comercial de `localStorage` salen de la tienda en la fase 2.
- Los importes del prototipo (dólares ficticios con envío fijo) no se trasladan sin más: la región y la moneda reales son una pregunta abierta de la [hoja de ruta](../ROADMAP.md).

## Verificación

- Los criterios de aceptación de la [especificación](../SPEC.md) pasan contra el servidor.
- La prueba de concurrencia pasa veinte veces seguidas y también con varias instancias del servidor (fase 5).
- En cada prueba de compra, el total que muestra la tienda coincide con el total del pedido.

## Referencias

- Medusa, ciclo de vida de las reservas: [docs.medusajs.com/resources/commerce-modules/inventory/reservations-lifecycle](https://docs.medusajs.com/resources/commerce-modules/inventory/reservations-lifecycle). Establece que la reserva se crea al completar el carrito y que la cantidad disponible es la existente menos la reservada.
- Medusa, moneda del carrito y región: [docs.medusajs.com/resources/commerce-modules/cart/concepts](https://docs.medusajs.com/resources/commerce-modules/cart/concepts) y [docs.medusajs.com/resources/storefront-development/cart](https://docs.medusajs.com/resources/storefront-development/cart).
- Medusa, finalizar el carrito desde la tienda: [docs.medusajs.com/resources/storefront-development/checkout/complete-cart](https://docs.medusajs.com/resources/storefront-development/checkout/complete-cart).
- Medusa, módulos de infraestructura de producción, incluido el de bloqueos: [docs.medusajs.com/learn/deployment/general](https://docs.medusajs.com/learn/deployment/general).
