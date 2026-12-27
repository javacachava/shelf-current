# Shelf Current

**Prototipo de una tienda de objetos para el hogar, en español e inglés: doce productos ficticios con variantes, filtros, búsqueda, bolsa, pedido de prueba, panel de gestión y un estudio de tableros, todo en el navegador y sin servidor.**

El repositorio contiene el prototipo funcional y el diseño de su versión de producción: una tienda Next.js sobre Medusa, PostgreSQL y Redis, donde el servidor calcula los totales y reserva el inventario, los pagos son de prueba y la administración está separada del visitante. Ese servidor está diseñado y documentado, no construido.

*English: a prototype of a home-goods store in Spanish and English: twelve fictional products with variants, filters, search, a bag, a test order, a management panel and a moodboard studio, all in the browser and without a server. The repository holds the working prototype and the design of its production version: a Next.js storefront on Medusa, PostgreSQL and Redis, where the server computes totals and reserves stock, payments are test-only and administration is separated from the visitor. That back end is designed and documented, not built. Documentation is in Spanish.*

[![CI](https://github.com/javacachava/shelf-current/actions/workflows/ci.yml/badge.svg)](https://github.com/javacachava/shelf-current/actions/workflows/ci.yml)

[Demo en vivo](https://oliverascencio.com/demos/shelf-current/es/) · [Arquitectura](docs/ARCHITECTURE.md) · [Hoja de ruta](docs/ROADMAP.md) · [Decisiones (ADR)](docs/adr) · [Índice de documentación](docs/README.md)

![Inicio de Shelf Current con la portada editorial y el catálogo de objetos](docs/evidence/home-1440.png)

## Estado

> **Prototipo conceptual, versión 0.1.0.** Shelf Current no es una tienda real: los productos, los precios y los pedidos son ficticios, no se procesa ningún pago y no hay inventario comercial, entrega, autenticación ni servidor. Todo el estado vive en el navegador y se pierde al limpiar el almacenamiento. Las fotografías son referencias de Pexels y no representan artículos en venta. El panel de gestión es deliberadamente abierto: no tiene control de acceso.

| Área | Estado | Detalle |
|---|---|---|
| Catálogo de doce objetos con dos variantes cada uno | Implementado | Veinticuatro unidades de inventario, tres categorías, filtros, búsqueda con sugerencias, orden por precio, vista rápida, favoritos y comparador de hasta tres objetos. |
| Bolsa y pedido de prueba | Implementado | Importes en centavos enteros, envío de tarifa fija, impuesto de ejemplo, código de descuento de demostración (`CURRENT10`) y un pedido que guarda una copia de las líneas y los precios. Descuenta existencias y no permite vender más de lo disponible. |
| Comprobante en PDF | Implementado | Generado en el navegador con jsPDF; no sale del dispositivo. |
| Persistencia local | Implementado | El estado comercial se guarda en `localStorage` con detección optimista de cambios en otras pestañas; los tableros, en IndexedDB con comprobación de revisión dentro de la transacción. No hay atomicidad entre pestañas. |
| Panel de gestión | Simulado | Crear, editar, duplicar y archivar productos ficticios, existencias por variante, colecciones, promociones, pedidos con estados simulados y reporte de importes brutos con exportación CSV. Sin autenticación ni permisos. |
| Cuenta local | Simulado | Guarda datos de ejemplo, favoritos, historial y solicitudes de devolución solo en el navegador. No es identidad ni recopila datos de pago. |
| Shop the Room y Moodboard Studio | Implementado | Compra de los objetos de una escena con sus variantes; tableros con fotografías y colores, movimiento por puntero y teclado, presupuesto y exportación a PNG. |
| Modelo 3D de Still Vessel | Implementado | Interpretación procedural con Three.js (rotación, zoom, color conceptual y luz). No es una réplica del objeto. Sin biblioteca GLB ni realidad aumentada. |
| Español e inglés | Parcial | Rutas equivalentes en `/es` y `/en`. La traducción necesita revisión editorial. |
| Accesibilidad | Parcial | Verificada con axe y pruebas de teclado. Falta la revisión con lector de pantalla y en dispositivos físicos. |
| Servidor de comercio (Medusa, PostgreSQL, Redis) | Diseñado | Catálogo, carrito, pedidos, inventario, clientes y pagos en módulos nativos de Medusa ([ADR 0002](docs/adr/0002-motor-de-comercio-medusa.md)). |
| Totales e inventario calculados en el servidor | Diseñado | Moneda y región explícitas, reservas al completar el carrito y pruebas de concurrencia ([ADR 0003](docs/adr/0003-dinero-totales-e-inventario-en-el-servidor.md)). |
| Pagos de prueba sin tarjeta real | Diseñado | Proveedor de sistema de Medusa, equivalente al pago contra entrega ([ADR 0004](docs/adr/0004-pagos-de-prueba-sin-tarjeta-real.md)). |
| Administración separada del visitante | Diseñado | Actores `user` y `customer`, clave pública para la tienda y secretos solo en el servidor ([ADR 0005](docs/adr/0005-acceso-de-administracion-y-visitantes.md)). |
| Medios, comprobantes y licencias de imagen | Diseñado | Almacenamiento S3 y sustitución de las fotografías de referencia ([ADR 0006](docs/adr/0006-medios-archivos-y-licencias-de-imagenes.md)). |
| Pagos reales, impuestos fiscales, logística, mercado de varios vendedores y multimoneda operativa | Fuera de alcance | Excluidos desde la [especificación](docs/SPEC.md). |

## Qué incluye

- **Recorrido completo de compra:** de la portada a la ficha con variante, la bolsa lateral, el pedido de prueba y su comprobante, sin red.
- **Dominio con reglas explícitas:** un módulo de TypeScript concentra el cálculo de totales, el stock y los pedidos, con un esquema Zod versionado para el estado guardado y pruebas propias.
- **Panel de gestión de ejemplo:** productos, colecciones, promociones, pedidos y existencias, para mostrar el flujo de trabajo de quien administra la tienda, sin fingir permisos.
- **Experiencias propias:** Shop the Room, comparador, Moodboard Studio y un objeto en 3D procedural.
- **Diseño de producción documentado:** arquitectura con diagramas, modelo de datos, decisiones con alternativas y hoja de ruta con criterios de salida.
- **Identidad propia:** paleta `#233E64`, `#E3E8F0`, `#8297B2`, `#D2B89A` y `#FFFFFF`, con DM Sans e Instrument Serif alojadas en el mismo origen.

## Stack

| Capa | Prototipo (hoy) | Producción (objetivo) |
|---|---|---|
| Interfaz | Next.js 16.4 (App Router), React 19.3 y TypeScript estricto, con CSS propio | Igual; la especificación prevé Tailwind CSS, decisión pendiente (hoja de ruta) |
| Validación | Zod 4.6 sobre el estado guardado | Zod en la frontera con la API de la tienda |
| Catálogo, carrito, pedidos, inventario, clientes y pago | Módulo de dominio en el navegador | Módulos de Medusa: Product, Cart, Order, Inventory, Customer y Payment ([ADR 0002](docs/adr/0002-motor-de-comercio-medusa.md)) |
| Dinero e inventario | Centavos enteros y reglas en el navegador | El servidor es la autoridad ([ADR 0003](docs/adr/0003-dinero-totales-e-inventario-en-el-servidor.md)) |
| Base de datos | Ninguna: `localStorage` e IndexedDB | PostgreSQL |
| Caché, eventos y bloqueos | Ninguno | Redis, en los módulos de caché, bus de eventos, motor de flujos y bloqueos, cuando el despliegue lo requiera |
| Pagos | Ninguno | Proveedor de sistema de Medusa ([ADR 0004](docs/adr/0004-pagos-de-prueba-sin-tarjeta-real.md)) |
| Acceso | Ninguno; panel abierto | Módulo de autenticación de Medusa ([ADR 0005](docs/adr/0005-acceso-de-administracion-y-visitantes.md)) |
| Archivos | Fotografías en `public/` | Módulo de archivos con S3 ([ADR 0006](docs/adr/0006-medios-archivos-y-licencias-de-imagenes.md)) |
| 3D y comprobante | Three.js 0.187 y jsPDF 4.2 en el navegador | Igual; el comprobante se reevalúa en el ADR 0006 |
| Pruebas | ESLint 10, TypeScript y Playwright 1.65 con axe en Chromium, Firefox y WebKit | Además, pruebas de concurrencia de inventario, de acceso y de contrato con la API |

## Empezar

Requisitos: Node 24 (`nvm use`) y npm. Las pruebas de interfaz necesitan Google Chrome (en `/usr/bin/google-chrome` o en la ruta de `CHROMIUM_PATH`) y los navegadores de Playwright.

```sh
npm ci
npm run dev        # http://127.0.0.1:4328/es  (inglés: /en)
```

Verificación completa, igual que en CI:

```sh
npm run lint && npm run typecheck && npm run build
npx playwright install --with-deps chromium firefox webkit
npm run start &    # sirve la compilación en http://127.0.0.1:4329/es
SHELF_ORIGIN=http://127.0.0.1:4329 npm test
```

Variables de entorno:

| Variable | Uso |
|---|---|
| `SHELF_ORIGIN` | Origen contra el que corren las pruebas de interfaz (por defecto `http://127.0.0.1:4328`). |
| `DEMO_BASE` | Ruta base cuando la tienda se exporta como sitio estático en un subdirectorio, por ejemplo `/demos/shelf-current/`. Activa `output: 'export'`. |
| `CHROMIUM_PATH` | Ruta del ejecutable de Chrome para las pruebas. |
| `WEBKIT_EXECUTABLE_PATH` | Ruta opcional de un WebKit propio para las pruebas. |
| `SHELF_SKIP_WIDTHS` | Si se define, omite la ronda de anchos de pantalla en una de las pruebas. |

No se requieren secretos ni servicios externos.

## Estructura

```text
app/[locale]/        Rutas en es y en: portada, objeto, estudio, cuenta, panel y créditos
components/          Tienda, ficha, vista rápida, comparador, bolsa, estudio y panel de gestión
lib/
  catalog.ts         Doce productos, dos variantes cada uno y categorías
  domain.ts          Estado, bolsa, totales, descuentos, stock y pedidos (con esquema Zod)
  studio-db.ts       Tableros en IndexedDB con revisión transaccional
  receipt.ts         Comprobante en PDF
  photos.ts          Procedencia y créditos de las fotografías
public/assets/       Tipografías DM Sans e Instrument Serif con sus licencias, logotipos e ilustraciones
tests/               domain, site, experience, gallery, platform, catalog-admin,
                     catalog-cross-browser y admin-accessibility
docs/                Arquitectura, hoja de ruta, ADR, especificación, QA, diseño y evidencias
```

## Documentación

| Documento | Contenido |
|---|---|
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Contexto, bloques, flujos, estados, modelo de datos, seguridad y riesgos, con diagramas |
| [ROADMAP.md](docs/ROADMAP.md) | Fases hacia producción, criterios de salida y preguntas abiertas |
| [adr/](docs/adr) | Decisiones de arquitectura con alternativas y consecuencias |
| [SPEC.md](docs/SPEC.md) | Especificación del producto |
| [QA.md](docs/QA.md) | Registro histórico de verificaciones del prototipo |
| [design/](docs/design) | Identidad de marca y sistema visual |
| [prototype/](docs/prototype) | Documentos originales del prototipo: arquitectura, aceptación, operación y plan de implementación |
| [licenses.md](docs/licenses.md) | Licencias y procedencia de tipografías, fotografías y dependencias |

## Calidad y seguridad

- TypeScript estricto, ESLint, compilación y pruebas en cada cambio (GitHub Actions con permisos de solo lectura y acciones fijadas por *commit*).
- `npm audit` y Dependabot semanal. Política de reporte en [SECURITY.md](SECURITY.md).
- La tienda no usa cookies ni analítica y no hace peticiones a otros orígenes. El pedido de prueba no recopila datos de pago. El perfil opcional guarda nombre, correo y dirección de ejemplo solo en el navegador; no usar datos reales.
- Este repositorio no contiene credenciales ni datos personales. En producción, las claves de Medusa, de la base de datos, de Redis y del almacenamiento serán secretos del servidor, nunca variables del navegador.

## Licencia y créditos

El código y los textos propios se publican bajo licencia MIT (véase [LICENSE](LICENSE)). DM Sans e Instrument Serif se distribuyen con licencia SIL OFL (los textos están en `public/assets/`); Next.js, React, Three.js y jsPDF, bajo licencias de código abierto detalladas en [docs/licenses.md](docs/licenses.md).

Las fotografías son referencias de Pexels, con autoría y enlace en [docs/licenses.md](docs/licenses.md) y en la página de créditos de la tienda. Se usan como referencia visual y no representan artículos en venta. Los términos de la licencia de Pexels no se volvieron a verificar al preparar este repositorio; léalos en [pexels.com/license](https://www.pexels.com/license/) antes de reutilizar las imágenes.

Autoría: Oliver Ascencio · [oliverascencio.com](https://oliverascencio.com)
