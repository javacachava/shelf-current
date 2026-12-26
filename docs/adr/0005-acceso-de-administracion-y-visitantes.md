# ADR 0005: acceso de administración y de visitantes

- **Estado:** Aceptada como diseño; no implementada.
- **Fecha:** 2026-12-26

## Contexto

El panel de gestión del prototipo es deliberadamente abierto: cualquiera que abra su ruta puede crear productos, ajustar existencias y cambiar estados de pedido, porque todo ocurre en su propio navegador y con datos ficticios. En una tienda con servidor eso sería un fallo de seguridad grave. La especificación pide que los secretos vivan en el servidor, que el acceso de administración esté separado y que un visitante no tenga acceso a la administración.

Hay tres tipos de peticiones con exigencias distintas: las anónimas de la tienda (ver catálogo, armar un carrito), las de un cliente identificado (ver sus pedidos) y las de administración (cambiar catálogo, stock y pedidos).

## Opciones consideradas

| Opción | A favor | En contra |
|---|---|---|
| **Actores separados de Medusa**: `user` para la administración y `customer` para la tienda | La separación está en el modelo de identidad; permite restringir los métodos de acceso de cada actor | Dos poblaciones de cuentas que mantener |
| Una sola identidad con un campo de rol | Una tabla y un inicio de sesión | Una escalada de privilegios convierte a un cliente en administrador; mezcla datos de clientes y de personal |
| Proteger la administración solo por red (VPN o lista de direcciones) | Reduce la exposición | Es un complemento, no un sustituto: sin identidad propia no hay quién responda por un cambio |
| Inicio de sesión único externo para la administración | Gestión central de personal y segundo factor | Más piezas para una tienda pequeña; se puede añadir después sin cambiar el modelo de actores |

## Decisión

1. Usar los dos **actores** de Medusa: `user` para la administración y `customer` para la tienda.
2. Declarar la política de acceso de forma explícita en la configuración (`authMethodsPerActor`) en lugar de depender de los valores por defecto. El actor `user` solo se autentica con `emailpass`. El actor `customer` se restringe a los proveedores que la tienda ofrezca.
3. La tienda web envía una **clave pública** en la cabecera `x-publishable-api-key` en cada petición a las rutas `/store`. Esa clave identifica los canales de venta y limita los datos a ellos; no es un secreto. Nunca se envía a la tienda ninguna credencial de administración, y el código de la tienda no tiene ninguna ruta que llame a las rutas de administración.
4. Los secretos del servidor (base de datos, Redis, almacenamiento, claves de firma) viven como variables de entorno o en un gestor de secretos del alojamiento. El repositorio solo contiene un `.env.example` con valores vacíos.
5. No hay registro público de administradores. Las cuentas de administración se crean por invitación o desde el servidor.
6. Los límites de tasa en las rutas de inicio de sesión y la restricción de los orígenes permitidos para la tienda y la administración se añaden en la fase 5 de la [hoja de ruta](../ROADMAP.md).
7. El panel abierto del prototipo permanece solo en la demostración estática, rotulado como de ejemplo.

## Consecuencias

- Hay que mantener dos poblaciones de cuentas y dos flujos de inicio de sesión.
- `emailpass` autentica con correo y contraseña; un segundo factor requeriría otro proveedor de autenticación. Si la administración llegara a manejar datos reales, se evaluaría un inicio de sesión único con segundo factor, que la configuración por actor permite incorporar.
- La clave pública no protege nada por sí sola: la seguridad de los datos de un cliente depende de su sesión, no de esa clave.
- Se eliminan del navegador todas las operaciones de escritura sobre catálogo, stock y pedidos.

## Verificación

- Una petición sin sesión a una ruta de administración recibe un rechazo de autenticación.
- Un cliente autenticado no puede usar rutas de administración.
- Una petición a una ruta de tienda sin la clave pública falla con el error documentado.
- Una prueba busca en el paquete compilado de la tienda los valores de las variables secretas del servidor y no encuentra ninguno.
- El repositorio no contiene credenciales: se revisa con un análisis de secretos antes de cada publicación, y la fase 5 de la hoja de ruta lo automatiza en la integración continua.

## Referencias

- Medusa, proveedores de autenticación y `authMethodsPerActor`: [docs.medusajs.com/resources/commerce-modules/auth/auth-providers](https://docs.medusajs.com/resources/commerce-modules/auth/auth-providers). Por defecto, el actor `user` está restringido a `emailpass`; los demás pueden usar cualquier proveedor instalado salvo que se restrinja.
- Medusa, clave pública de la API de tienda: [docs.medusajs.com/resources/commerce-modules/sales-channel/publishable-api-keys](https://docs.medusajs.com/resources/commerce-modules/sales-channel/publishable-api-keys) y [docs.medusajs.com/resources/storefront-development/publishable-api-keys](https://docs.medusajs.com/resources/storefront-development/publishable-api-keys).
