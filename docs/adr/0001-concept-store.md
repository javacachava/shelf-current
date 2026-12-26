# ADR 0001: catálogo conceptual como frontend local

Estado: aceptada para revisión.

Se conserva la identidad editorial, el logotipo y las doce ilustraciones existentes de Shelf Current. Los visitantes pueden explorar el recorrido solicitado con productos, stock y pedidos de ejemplo, identificados como ficticios. Next.js y TypeScript mantienen rutas individuales y variantes enlazables; React gestiona interacciones y almacenamiento local validado. No se implementa Medusa, acceso administrativo, cobros ni órdenes reales dentro de esta fase de frontend.

Se investigó la [guía de Shopify para seleccionar variantes](https://shopify.dev/docs/storefronts/hydrogen/products), que recomienda representar la selección en la URL y señalar disponibilidad, y el [checklist de tiendas de Shopify](https://shopify.dev/docs/storefronts/themes/store/test-theme/checklist), que contempla variantes agotadas. Se consultaron las [instrucciones de W3C para formularios](https://www.w3.org/WAI/tutorials/forms/instructions/). Se adaptaron principios generales sin copiar diseños, código ni recursos de terceros.
