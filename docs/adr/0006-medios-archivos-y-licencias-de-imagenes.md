# ADR 0006: medios, archivos y licencias de imágenes

- **Estado:** Aceptada como diseño; no implementada.
- **Fecha:** 2026-12-26

## Contexto

El prototipo sirve sus imágenes desde la carpeta `public/` de la tienda: tres fotografías de referencia de Pexels por objeto, en WebP, más ilustraciones SVG. La autoría y el enlace de cada fotografía están en `lib/photos.ts`, en `docs/licenses.md` y en la página de créditos. El comprobante del pedido se genera en el navegador con jsPDF y no sale del dispositivo.

La especificación pide, para producción, recursos de catálogo públicos o almacenamiento S3 privado con direcciones temporales. Hay dos problemas distintos y conviene no mezclarlos:

- **Archivos.** Las imágenes de catálogo son públicas y deben servirse rápido y con caché; los comprobantes son datos de una persona y no deben ser accesibles por otra.
- **Licencias.** Las fotografías de referencia ilustran un prototipo; no son fotografía de producto de ninguna tienda real. Para vender artículos reales haría falta fotografía propia o licenciada para uso comercial.

El módulo de archivos de Medusa admite un solo proveedor a la vez, y su proveedor S3 se configura con la dirección pública de los archivos (`file_url`), las credenciales, la región, el contenedor y, opcionalmente, un punto de acceso. Esto condiciona cómo se separan lo público y lo privado.

## Opciones consideradas

**Imágenes de catálogo**

| Opción | A favor | En contra |
|---|---|---|
| **Módulo de archivos de Medusa con almacenamiento compatible con S3 y red de entrega** | Las sube la administración; la tienda no necesita desplegarse para cambiar una foto; caché de la red de entrega | Hay que generar los tamaños y formatos antes de subir; un almacenamiento más que operar |
| Dentro de `public/` de la tienda web | Es lo que hace el prototipo; sin servicios | Cambiar una foto exige una nueva compilación; la administración no puede gestionarlas |
| Servicio externo de transformación de imágenes | Genera tamaños al vuelo | Otra dependencia y otro costo para un catálogo pequeño |

**Comprobante del pedido**

| Opción | A favor | En contra |
|---|---|---|
| **Generarlo bajo demanda a partir de los datos del pedido y entregarlo a la persona autenticada, sin guardarlo** | No hay archivo privado que proteger ni caducar; siempre refleja el pedido actual | Consume tiempo de servidor en cada descarga |
| Guardarlo en almacenamiento privado y entregar una dirección temporal | Se genera una vez | Requiere que el proveedor de archivos pueda emitir direcciones temporales y un contenedor privado, y el módulo admite un solo proveedor; esa capacidad no se verificó |
| Seguir generándolo en el navegador con jsPDF | Nada sale del dispositivo; ya está hecho | Se construye con datos del cliente: en producción debe partir del pedido del servidor |

## Decisión

1. **Catálogo:** las imágenes se suben con el módulo de archivos de Medusa a un almacenamiento compatible con S3 y se sirven por una red de entrega con caché. Antes de subirlas se generan versiones de varios anchos en WebP o AVIF, con dimensiones declaradas para evitar saltos de diseño.
2. **Comprobante:** se genera bajo demanda en el servidor a partir del pedido y se entrega solo a la persona autenticada que lo hizo; no se almacena. Si la fase 4 comprueba que el proveedor S3 puede emitir direcciones temporales con un contenedor privado, se reevalúa guardarlo. Mientras tanto, el prototipo conserva el comprobante en el navegador.
3. **Licencias:** ninguna fotografía de referencia pasa a producción. Cada imagen publicada tiene registrados autor, origen, licencia y fecha de comprobación en `docs/licenses.md`, y su licencia permite el uso comercial en una tienda. No se publican imágenes con personas identificables ni marcas ajenas. El texto alternativo de cada imagen describe el objeto, no la fotografía.
4. La licencia de Pexels no se volvió a leer al preparar este repositorio, porque su página bloquea las lecturas automáticas. Hay que leerla en un navegador antes de reutilizar cualquier fotografía fuera del prototipo.

## Consecuencias

- Hay que producir o licenciar fotografía de catálogo: es trabajo de contenido, no de código, y bloquea la salida a producción.
- Los comprobantes dejan de ser un archivo y pasan a ser una ruta autenticada del servidor, que debe protegerse con el modelo de acceso del [ADR 0005](0005-acceso-de-administracion-y-visitantes.md).
- Como el módulo de archivos admite un solo proveedor, la política pública del contenedor es la de las imágenes de catálogo; cualquier archivo privado necesitaría otra vía.

## Verificación

- Cada imagen publicada aparece en `docs/licenses.md` con su licencia, y una revisión manual comprueba que permite el uso comercial.
- Las imágenes públicas se sirven con encabezados de caché y desde la red de entrega.
- Una prueba comprueba que un cliente no puede descargar el comprobante de otro.
- El tiempo de carga de la imagen principal y el desplazamiento de diseño se miden en la fase 5.

## Referencias

- Medusa, proveedor S3 del módulo de archivos: [docs.medusajs.com/resources/infrastructure-modules/file/s3](https://docs.medusajs.com/resources/infrastructure-modules/file/s3). Indica que el módulo de archivos acepta un solo proveedor y lista sus opciones (`file_url`, `access_key_id`, `secret_access_key`, `region`, `bucket` y `endpoint`).
- Licencia de Pexels: [pexels.com/license](https://www.pexels.com/license/) (no verificada; véase la decisión 4).
