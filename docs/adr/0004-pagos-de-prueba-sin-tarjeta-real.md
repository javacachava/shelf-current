# ADR 0004: pagos de prueba sin tarjeta real

- **Estado:** Aceptada como diseño; no implementada.
- **Fecha:** 2026-12-26

## Contexto

La especificación excluye los pagos reales y pide completar el recorrido con una confirmación de pedido sin cobro, usando un proveedor de pago manual o de prueba compatible. El prototipo ya lo hace de forma simulada: el formulario de la bolsa no recopila datos de pago y el pedido solo se registra en el navegador.

En la versión con servidor hay que decidir qué proveedor de pago cierra el pedido: el flujo de finalización del carrito de Medusa incluye un paso que valida los pagos del carrito, de modo que el pedido no se completa sin resolver ese punto.

## Opciones consideradas

| Opción | A favor | En contra |
|---|---|---|
| **Proveedor de pago del sistema de Medusa** | Es un marcador que no procesa pagos y delega el cobro al comercio, como el pago contra entrega; no necesita cuentas ni claves de terceros; el recorrido de pedido queda completo | No ejercita ninguna integración real: la parte del cobro no se prueba |
| Pasarela de pagos real en modo de prueba | Se parece más a producción: autorización, error de tarjeta, devoluciones | Necesita una cuenta, claves y tarjetas de prueba; el formulario de tarjeta entra en el diseño y amplía la superficie de seguridad; contradice la exclusión de pagos de la especificación |
| Simular el pago en la tienda web | Ninguna dependencia | El servidor no sabría que el pedido se pagó; vuelve a una lógica de cliente que el [ADR 0003](0003-dinero-totales-e-inventario-en-el-servidor.md) retira |

## Decisión

1. Usar el **proveedor de pago del sistema** de Medusa, con identificador `pp_system`, para completar los pedidos de prueba. No procesa ningún cobro.
2. La tienda web no tiene campos de tarjeta, no recibe datos de pago y no se conecta a ninguna pasarela.
3. Cada pedido de prueba se rotula como tal en la confirmación, en el comprobante y en la administración, para que nadie lo tome por una venta.
4. Una pasarela real queda fuera de alcance. Si algún día se añadiera, sería una decisión nueva con su propio ADR, que debería evaluar el alcance de cumplimiento de la industria de tarjetas de pago, usar campos alojados por la pasarela y mantener los datos de tarjeta fuera de este sistema.

## Consecuencias

- El flujo de pedido, la reserva de inventario y el comprobante se prueban de punta a punta sin riesgo financiero.
- La parte de autorización, error de pago y devolución no se ejercita; el criterio de aceptación "completar un pedido de prueba" no la incluye y esta documentación no afirma lo contrario.
- La confirmación no puede decir "pagado". Dice "pedido de prueba registrado", y el estado de pago del pedido no debe indicar un cobro realizado.

## Verificación

- Una prueba completa un carrito con el proveedor del sistema y comprueba que el pedido existe, que el stock se redujo y que el estado de pago no indica un cobro.
- Una prueba busca en la tienda web campos de tarjeta y llamadas a dominios de pasarelas: no debe haber ninguno.

## Referencias

- Medusa, proveedor de pago del sistema (`pp_system`): [docs.medusajs.com/resources/commerce-modules/payment/payment-provider](https://docs.medusajs.com/resources/commerce-modules/payment/payment-provider). Lo describe como un marcador que no procesa pagos y que funciona de forma parecida al pago contra entrega.
- Medusa, completar el carrito con el proveedor del sistema: [docs.medusajs.com/resources/storefront-development/checkout/complete-cart](https://docs.medusajs.com/resources/storefront-development/checkout/complete-cart).
