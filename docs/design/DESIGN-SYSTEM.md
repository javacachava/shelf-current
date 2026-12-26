# Shelf Current · sistema visual de revisión

Identidad editorial independiente para una tienda conceptual; los productos se representan con gráficos vectoriales existentes, no con fotografía. `logo.svg` es la marca inicial. Las variantes derivadas `assets/isotipo.svg`, `assets/logo-dark.svg`, `assets/logo-light.svg` y `assets/favicon.svg` utilizan la misma geometría. Son propuestas de identidad sin certificación de marca.

- Colores base: tinta `#233E64`, azul claro `#E3E8F0`, acento `#8297B2`, arena `#D2B89A`, fondo `#F8F9FB` y blanco. Se ajustaron colores de texto secundario para contraste; `tokens.json` conserva las especificaciones iniciales.
- Tipografía: DM Sans para navegación, controles y texto; Instrument Serif para titulares editoriales. Ambas están almacenadas localmente con sus licencias OFL en `assets/`.
- Componentes: encabezado con bolsa, portada editorial, filtros y búsqueda, catálogo, ficha con variantes, bolsa, checkout, pedidos y estudio de existencias por variante. Las ilustraciones originales se etiquetan como conceptuales.
- Separación editorial amplia, cuadrícula adaptable de cuatro a dos columnas y controles con foco visible; modales nativos, estados vacíos y botones deshabilitados cuando corresponde. Se respeta `prefers-reduced-motion`.

Referencias y límites de acceso están en `../../INVESTIGACION-FASE-01.md`. El diseño no copia recursos de terceros.

## Revisión visual · 1 diciembre 2026

Doce objetos ficticios disponen de ilustraciones vectoriales originales diferentes, generadas por `tools/create-illustrations.py`. Luz, sombras y superficies dan profundidad al catálogo sin presentarlo como fotografía ni venta real. La portada combina azul, arena y degradados suaves, conservando la marca. Se consultaron [Shopify: filtros](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-filters) y [Baymard: información en listas de producto](https://baymard.com/research-articles/product-listing-information); los patrones se adaptan sin copiar diseños.

Para el estudio de existencias se consultaron la [guía de variantes de Medusa](https://docs.medusajs.com/user-guide/products/variants) y las [instrucciones de formularios de W3C](https://www.w3.org/WAI/tutorials/forms/instructions/). La edición por variante es exclusivamente local; la integración y autorización de administración siguen fuera de esta fase.
