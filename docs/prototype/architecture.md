# Arquitectura de la demo local

```mermaid
flowchart LR
  N[Next.js: rutas ES/EN] --> C[Catálogo, ficha y tienda React]
  C --> D[Dominio: inventario, bolsa y pedido simulado]
  D --> L[localStorage: estado comercial de muestra]
  C --> A[Cuenta y panel locales]
  A --> L
  C --> S[Moodboard Studio]
  S --> I[IndexedDB: tableros y revisión transaccional]
  S --> P[Canvas: exportación PNG]
  D --> PDF[jsPDF: comprobante local]
```

Los doce productos iniciales y sus fotografías son referencias de ejemplo; el panel añade productos ficticios al estado local, reutilizando fotografías de referencia licenciadas y una variante conceptual. Las colecciones creadas también se guardan localmente y filtran la tienda. Las compras guardan una instantánea del nombre y precio; los productos archivados se conservan para el historial. `lib/domain.ts` valida los datos, calcula importes en centavos y conserva una instantánea de cada pedido. El checkout admite envío o retiro, impuesto de muestra del 0/5/10 % y códigos de descuento configurables de demo, sin tratamiento fiscal ni cobros. El porcentaje aplicado queda en la instantánea y el cálculo del pedido se verifica al cargar el estado, incluso si después cambia la promoción. El formulario del checkout no se guarda; el perfil opcional de `/es/account` sí almacena los datos introducidos únicamente en el navegador. Utilizar solo datos ficticios.

Bolsa, stock y pedidos usan `localStorage`, con detección optimista de cambios en otras pestañas: no hay atomicidad entre pestañas. El estudio de tableros usa IndexedDB en otra base y compara la revisión dentro de una transacción de escritura. Si el almacenamiento no está disponible o está corrupto, se avisa; no se afirma persistencia. Las solicitudes de devolución y los estados son etiquetas locales sin consecuencias logísticas. El panel no está protegido. No hay API comercial, servidor de pagos, base de datos compartida, acceso de usuarios real ni publicación.
