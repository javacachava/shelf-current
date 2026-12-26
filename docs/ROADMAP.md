# Hoja de ruta de Shelf Current

Este documento ordena el camino del prototipo, que corre en el navegador, hacia la tienda de producción que describe la [arquitectura](ARCHITECTURE.md). Cada fase tiene criterios de salida que se pueden comprobar con una prueba o con una inspección; ninguna se da por terminada sin ellos. Solo la fase 0 está hecha.

## Situación actual

| Área | Hoy | Falta para producción |
|---|---|---|
| Catálogo | Doce productos en código, dos variantes cada uno | Catálogo en Medusa, con región y moneda explícitas |
| Carrito y totales | Reglas en el navegador, importes en centavos enteros | El servidor es la autoridad ([ADR 0003](adr/0003-dinero-totales-e-inventario-en-el-servidor.md)) |
| Inventario | Existencias en `localStorage`, sin atomicidad entre pestañas | Reservas al completar el carrito y prueba de concurrencia |
| Pedido de prueba | Se guarda en el navegador | Pedido en PostgreSQL, con pago del sistema ([ADR 0004](adr/0004-pagos-de-prueba-sin-tarjeta-real.md)) |
| Administración | Panel local sin control de acceso | Administración de Medusa con actor propio ([ADR 0005](adr/0005-acceso-de-administracion-y-visitantes.md)) |
| Medios | Fotografías de referencia de Pexels | Fotografía propia o con licencia verificada y almacenamiento S3 ([ADR 0006](adr/0006-medios-archivos-y-licencias-de-imagenes.md)) |
| Accesibilidad | axe y pruebas de teclado | Lector de pantalla y dispositivos físicos |
| Traducción | Borrador sin revisión editorial | Revisión por una persona nativa |

## Fase 0. Prototipo en el navegador (hecha)

Alcance: tienda, ficha, bolsa, pedido de prueba, panel local, estudio de tableros y documentación.

Salida cumplida: ESLint, TypeScript y las ocho pruebas de Playwright pasan; sin peticiones a otros orígenes; el estado guardado se valida con un esquema versionado.

## Fase 1. Servidor de comercio local con el catálogo

Alcance:
- Medusa y PostgreSQL en el equipo de desarrollo con Docker Compose, sin Redis.
- Una región con su moneda, tres categorías, doce productos con dos variantes y una ubicación de stock con seis unidades por variante, igual que el prototipo.
- La tienda lee el catálogo de la API de la tienda enviando la clave pública, y conserva las rutas y la variante en la dirección (`/es/object/vessel?variant=Ink`).
- Esquemas Zod en la frontera con la API.

Criterios de salida:
- La portada, los filtros, la búsqueda y las fichas funcionan contra Medusa con los mismos doce productos.
- Una prueba de contrato falla si la API cambia la forma de un producto.
- El paquete compilado de la tienda no contiene ninguna clave secreta (una prueba busca los valores de las variables de entorno del servidor en los archivos generados).

## Fase 2. Carrito, pedido de prueba e inventario en el servidor

Alcance:
- Carrito y finalización del pedido por la API de la tienda, con pago del sistema.
- Retirar de la tienda el cálculo de `quote` y el estado comercial de `localStorage`. Quedan solo las preferencias de interfaz.
- Reservas de inventario al completar el carrito.

Criterios de salida:
- Los criterios de aceptación de la [especificación](SPEC.md) pasan contra el servidor: agregar una variante, cambiar la cantidad, recalcular el total, completar un pedido de prueba, consultarlo y ajustar el stock.
- Prueba de concurrencia: veinte compradores simultáneos de la última unidad producen un solo pedido; los demás reciben una respuesta de carrito con el error de stock. La prueba pasa veinte veces seguidas.
- El total mostrado y el total del pedido coinciden en cada prueba, incluidos descuento, impuesto y envío.

## Fase 3. Administración y acceso

Alcance:
- Administración de Medusa con la marca de la tienda; el actor `user` solo con `emailpass`; sin registro público de administradores.
- Retirar el panel local abierto de la versión con servidor (puede quedar en la demostración estática).

Criterios de salida:
- Una petición sin sesión a una ruta de administración recibe un rechazo de autenticación.
- Un cliente autenticado no puede usar rutas de administración.
- La tienda web no contiene el token ni la clave de administración.

## Fase 4. Medios y comprobantes

Alcance:
- Módulo de archivos con S3 para las imágenes de catálogo.
- Sustitución de las fotografías de referencia por fotografía propia o con licencia verificada.
- Decisión sobre el comprobante: seguir generándolo en el navegador o hacerlo en el servidor ([ADR 0006](adr/0006-medios-archivos-y-licencias-de-imagenes.md)).

Criterios de salida:
- Cada imagen publicada tiene autoría y licencia registradas en `docs/licenses.md`, y la licencia permite el uso comercial.
- Las imágenes públicas se sirven por la red de entrega con caché; un comprobante no es accesible por otra persona.

## Fase 5. Endurecimiento y operación

Alcance:
- Redis para caché, bus de eventos, motor de flujos y bloqueos, si las mediciones lo justifican.
- Límites de tasa en las rutas públicas, registros estructurados y métricas de latencia y de errores del pago.
- Copias de seguridad de PostgreSQL con una restauración de prueba, integración y despliegue continuos, y un presupuesto de rendimiento en CI.

Criterios de salida:
- La restauración de una copia se ejecuta y se documenta.
- El presupuesto de rendimiento rompe la compilación si se supera.
- La prueba de concurrencia de la fase 2 pasa también con varias instancias del servidor.

## Fase 6. Revisión humana

Alcance: revisión con lector de pantalla, con dispositivos físicos y con la revisión editorial de la traducción; prueba de usabilidad del recorrido de compra con personas.

Criterios de salida: los hallazgos críticos están corregidos y las limitaciones restantes quedan registradas en [QA.md](QA.md).

## Preguntas abiertas

1. ¿Se adopta Tailwind CSS, como prevé la especificación, o se conserva el CSS propio con tokens?
2. ¿Qué alojamiento tendrá el servidor de comercio? La arquitectura solo exige un proceso Node persistente, PostgreSQL, Redis y almacenamiento de objetos.
3. ¿Qué región y moneda reales usará la tienda? Hoy es un dólar ficticio.
4. ¿Se conserva la demostración estática del prototipo cuando exista el servidor?
5. ¿Habrá fotografía propia o se licenciarán imágenes de catálogo?

## Definición de terminado de una fase

Los criterios de salida se comprueban y quedan pruebas en CI en verde, la documentación y los ADR reflejan lo construido, no hay secretos en el repositorio ni en el paquete de la tienda, y las limitaciones que quedan están escritas en [QA.md](QA.md).
