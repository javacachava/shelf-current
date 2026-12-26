# Arquitectura de Shelf Current

Este documento describe dos cosas y las mantiene separadas: el **prototipo** que existe hoy, una tienda que corre entera en el navegador, y la **versión de producción** que se diseñó y no se construyó, una tienda Next.js sobre Medusa, PostgreSQL y Redis. Cada afirmación indica a cuál de las dos se refiere. Sigue la estructura de arc42 en versión breve y usa el modelo C4 para los diagramas.

Documentos relacionados: [hoja de ruta](ROADMAP.md), [decisiones (ADR)](adr), [especificación](SPEC.md) y los [documentos originales del prototipo](prototype).

## 1. Introducción y objetivos

**Qué es.** Una tienda conceptual de objetos para el hogar, con doce productos ficticios, administración y pedido de prueba. Sirve para mostrar cómo se diseña una tienda en línea completa: el recorrido de compra, el trabajo de quien la administra y la arquitectura que la sostendría en producción.

**Objetivos de calidad**, por prioridad:

| Prioridad | Objetivo | Cómo se concreta |
|---|---|---|
| 1 | Correcta: nunca se vende stock inexistente ni se cobra un total distinto del mostrado | Totales e inventario calculados en el servidor; en el prototipo, reglas de dominio con pruebas ([ADR 0003](adr/0003-dinero-totales-e-inventario-en-el-servidor.md)) |
| 2 | Segura por diseño: el visitante no accede a la administración y los secretos no llegan al navegador | Actores separados y secretos solo en el servidor ([ADR 0005](adr/0005-acceso-de-administracion-y-visitantes.md)) |
| 3 | Usable en una pantalla pequeña y accesible | Siete anchos de 320 a 1920 px, teclado y axe en las pruebas |
| 4 | Verificable sin servicios externos | El prototipo no requiere secretos, red ni cuentas |
| 5 | Mantenible | TypeScript estricto, esquema Zod del estado, pruebas de dominio y de interfaz |

**Fuera de alcance** (desde la [especificación](SPEC.md)): mercado de varios vendedores, pagos reales, impuestos y facturación fiscal, logística real y multimoneda operativa.

## 2. Restricciones

- **Datos ficticios.** Productos, precios, pedidos y clientes no representan comercio real. El panel y los códigos de descuento son ejemplos.
- **Sin pago real.** Ningún flujo recopila datos de tarjeta ([ADR 0004](adr/0004-pagos-de-prueba-sin-tarjeta-real.md)).
- **No reconstruir la administración.** La especificación pide personalizar la marca sobre la administración de Medusa y no escribir una desde cero ([ADR 0002](adr/0002-motor-de-comercio-medusa.md)).
- **Fotografías de referencia.** Las fotografías (tres por objeto) vienen de Pexels y no representan artículos en venta ([ADR 0006](adr/0006-medios-archivos-y-licencias-de-imagenes.md)).
- **Node 24.** El prototipo y las pruebas usan esa versión.

## 3. Contexto y alcance

```mermaid
flowchart LR
  V["Visitante o cliente"] --> T["Shelf Current: tienda web"]
  A["Persona que administra"] --> M["Administración de Medusa"]
  T --> API["API de la tienda de Medusa"]
  M --> API2["API de administración de Medusa"]
  API --> PG[("PostgreSQL")]
  API2 --> PG
  API --> RD[("Redis")]
  T --> S3[("Almacenamiento S3: imágenes públicas")]
  API --> PAY["Proveedor de pago del sistema: sin cobro"]
```

*Producción (diseño).* La tienda web solo habla con la API de la tienda. La administración es otra aplicación, con otro tipo de acceso. No hay pasarela de pago real: el pago es un marcador que delega el cobro al comercio, como el pago contra entrega.

*Prototipo (hoy).* No existe nada a la derecha de la tienda web: todo corre en el navegador.

## 4. Estrategia de solución

| Objetivo | Decisión | Decisión registrada |
|---|---|---|
| No construir un motor de comercio | Usar los módulos nativos de Medusa para catálogo, carrito, pedidos, inventario, clientes y pago | [ADR 0002](adr/0002-motor-de-comercio-medusa.md) |
| Que el total y el stock sean confiables | El servidor calcula, reserva y registra; el navegador solo muestra | [ADR 0003](adr/0003-dinero-totales-e-inventario-en-el-servidor.md) |
| Completar el flujo sin cobrar | Proveedor de pago del sistema, sin tarjeta | [ADR 0004](adr/0004-pagos-de-prueba-sin-tarjeta-real.md) |
| Separar administración y visitante | Actores `user` y `customer`, clave pública de tienda y secretos en el servidor | [ADR 0005](adr/0005-acceso-de-administracion-y-visitantes.md) |
| Servir imágenes y comprobantes con control | Módulo de archivos con S3 y una política de licencias de imagen | [ADR 0006](adr/0006-medios-archivos-y-licencias-de-imagenes.md) |

## 5. Vista de bloques

### 5.1 Prototipo (hoy)

```mermaid
flowchart LR
  R["Next.js: rutas es y en"] --> UI["Tienda, ficha y estudio en React"]
  UI --> DOM["Dominio: bolsa, totales, stock y pedidos"]
  DOM --> LS[("localStorage: estado comercial")]
  UI --> ADM["Cuenta y panel locales"]
  ADM --> LS
  UI --> ST["Moodboard Studio"]
  ST --> IDB[("IndexedDB: tableros")]
  ST --> PNG["Canvas: exportación a PNG"]
  DOM --> PDF["jsPDF: comprobante local"]
```

El módulo de dominio (`lib/domain.ts`) es el único que modifica el estado comercial: valida con un esquema Zod versionado (`version` y `revision`), aplica los límites y calcula los importes. Los componentes de interfaz lo llaman y no calculan por su cuenta. Los tableros viven en otra base de IndexedDB, de modo que un fallo de una no afecta a la otra.

### 5.2 Producción (diseño)

```mermaid
flowchart TB
  subgraph Cliente
    NAV["Navegador"]
  end
  subgraph Tienda["Tienda web (Next.js)"]
    SSR["Rutas es y en: renderizado en el servidor"]
  end
  subgraph Comercio["Servidor de comercio (Medusa)"]
    STORE["API de la tienda"]
    ADMINAPI["API y panel de administración"]
    MOD["Módulos: Product, Cart, Order, Inventory, Customer, Payment, Auth"]
  end
  subgraph Datos
    PG[("PostgreSQL")]
    RD[("Redis")]
    OBJ[("Almacenamiento S3")]
  end
  NAV --> SSR
  SSR --> STORE
  NAV --> OBJ
  STORE --> MOD
  ADMINAPI --> MOD
  MOD --> PG
  MOD --> RD
  MOD --> OBJ
```

Medusa documenta los módulos de infraestructura de producción: caché, bus de eventos, motor de flujos y bloqueos, todos con proveedor Redis. La especificación pide Redis solo cuando el despliegue lo requiera; la fase 5 de la [hoja de ruta](ROADMAP.md) lo incorpora y mide si hace falta.

## 6. Vista de ejecución

### 6.1 Agregar una variante y completar un pedido de prueba (producción)

```mermaid
sequenceDiagram
  actor C as Cliente
  participant W as Tienda web
  participant S as API de la tienda
  participant I as Inventario
  C->>W: Elige una variante y la agrega a la bolsa
  W->>S: Crea el carrito en una región y agrega la línea
  S-->>W: Carrito con totales calculados en el servidor
  C->>W: Indica dirección y método de envío
  W->>S: Actualiza el carrito
  S-->>W: Totales recalculados
  C->>W: Confirma el pedido de prueba
  W->>S: Completa el carrito con el pago del sistema
  S->>I: Comprueba el stock y crea la reserva
  alt Hay stock
    I-->>S: Reserva creada
    S-->>W: Respuesta de tipo pedido
    W-->>C: Confirmación con el pedido
  else No hay stock
    I-->>S: Stock insuficiente
    S-->>W: Respuesta de tipo carrito con el error
    W-->>C: Aviso para ajustar la cantidad
  end
```

La API de la tienda responde a la finalización del carrito con un pedido o, si falla, con el carrito y el error; la interfaz decide por ese tipo de respuesta. La reserva se crea al completar el carrito y descuenta de la cantidad disponible, que es la existente menos la reservada ([ADR 0003](adr/0003-dinero-totales-e-inventario-en-el-servidor.md)).

### 6.2 Cálculo del total (prototipo)

```mermaid
flowchart TB
  A["Líneas de la bolsa: cantidad y centavos por línea"] --> B["Subtotal en centavos enteros"]
  B --> C{"Hay código de descuento activo"}
  C -- Sí --> D["Descuento: porcentaje sobre el subtotal, redondeado"]
  C -- No --> E["Sin descuento"]
  D --> F["Impuesto de ejemplo: 0, 5 o 10 por ciento sobre el subtotal con descuento"]
  E --> F
  F --> G{"Entrega"}
  G -- Estándar --> H["Envío de tarifa fija: 600 centavos"]
  G -- Recogida --> I["Sin envío"]
  H --> J["Total en centavos"]
  I --> J
```

Todo el cálculo usa enteros; el único redondeo ocurre al calcular el descuento y el impuesto (`Math.round` sobre puntos básicos), de modo que el comprobante, el historial y los reportes suman lo mismo. En producción esta función no se reescribe en el navegador: la sustituye el cálculo del servidor.

### 6.3 Ciclo de un carrito (producción)

```mermaid
stateDiagram-v2
  [*] --> Abierto
  Abierto --> Abierto: Cambia líneas o dirección
  Abierto --> Completando: Confirma el pedido
  Completando --> Pedido: Pago aceptado y stock reservado
  Completando --> Abierto: Falla el pago o no hay stock
  Pedido --> [*]
```

## 7. Vista de despliegue

*Prototipo.* `next build` genera la tienda. Con `DEMO_BASE` se exporta como sitio estático con `basePath` y `trailingSlash`, que es como se publica la demostración. Sin esa variable corre como aplicación Next.js (`next start`) y redirige `/` a `/es`.

*Producción (diseño).* Tres piezas con responsabilidades distintas, sin comprometerse con un proveedor:

| Pieza | Requisito | Nota |
|---|---|---|
| Tienda web | Un entorno Node para el renderizado en el servidor o una CDN si se exporta | Solo conoce la dirección de la API y la clave pública |
| Servidor de comercio | Un proceso Node persistente con acceso a PostgreSQL y Redis | Aquí viven los secretos |
| Datos | PostgreSQL gestionado con copias de seguridad, Redis y un almacenamiento de objetos compatible con S3 | Las copias se verifican con una restauración de prueba |

## 8. Modelo de datos

### 8.1 Prototipo: estado guardado en el navegador

```mermaid
erDiagram
  STATE ||--o{ ORDER : guarda
  STATE ||--o{ PROMOTION : guarda
  STATE ||--o{ COLLECTION : guarda
  STATE ||--o{ CUSTOM_PRODUCT : guarda
  ORDER ||--|{ ORDER_LINE : contiene
  STATE {
    int version
    int revision
  }
  ORDER {
    string id
    datetime at
    int shipping
    int tax_rate
    int discount
  }
  ORDER_LINE {
    string key
    int quantity
    int cents
  }
  PROMOTION {
    string code
    int percent
    boolean active
  }
  COLLECTION {
    string id
    string name_es
    string name_en
  }
  CUSTOM_PRODUCT {
    string id
    string name
    string category
    int cents
  }
```

Los doce productos iniciales están definidos en código (`lib/catalog.ts`), cada uno con dos variantes, y el stock inicial es de seis unidades por variante. El estado guardado añade lo que el panel crea. Los límites del esquema son: 100 pedidos, 74 líneas por pedido, 50 productos propios, 20 colecciones y 50 promociones.

### 8.2 Producción: modelo lógico sobre Medusa

Medusa define sus propias entidades; este diagrama es una vista simplificada de las que intervienen en el recorrido de compra y no las redefine ni las duplica.

```mermaid
erDiagram
  REGION ||--o{ CART : fija_moneda
  PRODUCT ||--|{ VARIANT : tiene
  VARIANT }o--o{ INVENTORY_ITEM : usa
  INVENTORY_ITEM ||--o{ INVENTORY_LEVEL : se_cuenta_en
  STOCK_LOCATION ||--o{ INVENTORY_LEVEL : aloja
  INVENTORY_ITEM ||--o{ RESERVATION_ITEM : se_reserva
  CART ||--|{ CART_LINE : contiene
  VARIANT ||--o{ CART_LINE : se_agrega
  CART ||--o| ORDER : se_completa_en
  ORDER ||--|{ ORDER_LINE : contiene
  CUSTOMER ||--o{ ORDER : realiza
  ORDER ||--o{ PAYMENT : registra
  REGION {
    string id
    string currency_code
  }
  INVENTORY_LEVEL {
    int stocked_quantity
    int reserved_quantity
  }
  RESERVATION_ITEM {
    int quantity
  }
  CART {
    string id
    string currency_code
  }
  ORDER {
    string id
    string status
  }
  PAYMENT {
    string provider_id
    int amount
  }
```

Dos reglas que salen de la documentación de Medusa y orientan el diseño: la moneda de un carrito la determina su región, y la cantidad disponible de un artículo en una ubicación es la cantidad en existencia menos la reservada.

## 9. Conceptos transversales

- **Dinero.** Siempre en la unidad menor de la moneda como entero. La región y la moneda son explícitas y viajan con el carrito. El prototipo formatea en dólares.
- **Estado y concurrencia.** En el prototipo, una operación de la bolsa es una sola actualización dentro de una pestaña, y `localStorage` no ofrece transacciones entre pestañas: se detecta el cambio de forma optimista y no hay atomicidad. En producción, la reserva de inventario y el módulo de bloqueos de Medusa resuelven la concurrencia, y una prueba la comprueba (hoja de ruta, fase 2).
- **Seguridad.** Hoy no hay autenticación y el panel es abierto por diseño de demostración. En producción, la tienda web envía una clave pública que identifica su canal de venta y limita los datos a ese canal, la administración exige otro tipo de actor y los secretos viven en el servidor.
- **Privacidad.** El prototipo no usa cookies ni analítica y no hace peticiones a otros orígenes; una prueba lo verifica. El perfil opcional guarda datos de ejemplo en el navegador.
- **Internacionalización.** Rutas `/es` y `/en` con los textos de producto en ambos idiomas. La traducción necesita revisión editorial.
- **Accesibilidad.** Foco visible, teclado en el estudio de tableros y en los diálogos, movimiento reducido y comprobación con axe. Falta la revisión con lector de pantalla y dispositivos físicos.
- **Rendimiento.** Las fotografías son WebP. No hay presupuesto de rendimiento en CI todavía (fase 5).

## 10. Decisiones de arquitectura

| ADR | Decisión |
|---|---|
| [0001](adr/0001-concept-store.md) | Catálogo conceptual como frontend local (prototipo) |
| [0002](adr/0002-motor-de-comercio-medusa.md) | Medusa como motor de comercio |
| [0003](adr/0003-dinero-totales-e-inventario-en-el-servidor.md) | Dinero, totales e inventario en el servidor |
| [0004](adr/0004-pagos-de-prueba-sin-tarjeta-real.md) | Pagos de prueba sin tarjeta real |
| [0005](adr/0005-acceso-de-administracion-y-visitantes.md) | Acceso de administración y de visitantes |
| [0006](adr/0006-medios-archivos-y-licencias-de-imagenes.md) | Medios, archivos y licencias de imágenes |

## 11. Riesgos y deuda técnica

| Riesgo | Efecto | Mitigación |
|---|---|---|
| El panel de gestión no tiene control de acceso | Cualquier persona que abra la ruta puede cambiar el estado local | Es una demostración local y está rotulado; en producción lo sustituye la administración de Medusa con otro actor (ADR 0005) |
| `localStorage` sin transacciones entre pestañas | Dos pestañas pueden pisarse el stock o la bolsa | Detección optimista de cambios y, en producción, reservas y bloqueos en el servidor |
| Los datos locales se pierden al limpiar el almacenamiento | El pedido y el stock de ejemplo desaparecen | Documentado; el botón de reinicio lo hace explícito |
| La traducción no tiene revisión editorial | Textos que una persona nativa corregiría | Fase 6 de la hoja de ruta |
| Fotografías de referencia con licencia de terceros | No sirven como fotografía de producto de una tienda real | Sustitución antes de producción (ADR 0006); los términos de Pexels no se volvieron a verificar |
| Sin pruebas de lector de pantalla ni de dispositivos físicos | Problemas que axe no detecta | Fase 6 |
| El servidor de comercio no está construido | La arquitectura de producción no se ha ejercitado | Fases 1 a 5, cada una con criterios de salida |
| WebKit no se ejecuta en el equipo de desarrollo (falta una biblioteca del sistema) | Un fallo de WebKit se vería solo en CI | CI ejecuta los tres navegadores |
| Una navegación interrumpe una precarga de Next en WebKit | WebKit informa de forma intermitente «due to access control checks» para una dirección con `?_rsc=` | La prueba entre navegadores descarta solo ese mensaje; cualquier otro error de página sigue haciendo fallar la prueba |

## 12. Glosario

| Término | Significado |
|---|---|
| Variante | Versión de un producto con su propio inventario, por ejemplo un color |
| Reserva | Cantidad de un artículo apartada para un pedido que no se ha cumplido |
| Región | En Medusa, el conjunto de reglas de venta de una zona; fija la moneda del carrito |
| Actor | En Medusa, el tipo de identidad que se autentica: administrador (`user`) o cliente (`customer`) |
| Clave pública de la tienda | Clave que identifica a la tienda web ante la API de la tienda; no es un secreto |
| Punto básico | Centésima de punto porcentual; 500 equivalen al 5 por ciento |
| ADR | Registro de una decisión de arquitectura, con alternativas y consecuencias |
