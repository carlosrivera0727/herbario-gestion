# Herbario · Gestión de tienda

Aplicación web local para registrar productos, inventario, proveedores y ventas de una tienda de hierbas y productos naturales.

## Archivos

- `index.html`: página principal.
- `estilos.css`: diseño adaptable para computadora y celular.
- `app.js`: catálogo, ventas, inventario e historial.
- `mejoras.js`: vencimientos, costos y ganancias, comprobantes, reportes y respaldos.
- `tienda.html`: acceso compatible que abre la página principal.

## Cómo abrirla

Descarga el repositorio en formato ZIP, descomprímelo y abre `index.html`. Mantén todos los archivos juntos en la misma carpeta. También puedes usarla desde un servidor web estático.

## Funciones

- Catálogo con búsqueda, categorías, precio, costo y existencias.
- Registro de proveedores y contacto para cada producto.
- Fecha de vencimiento y alertas de productos que vencen dentro de 30 días.
- Registro de ventas por efectivo, Yape/Plin, tarjeta o transferencia.
- Descuento automático del inventario y ganancia estimada por venta.
- Resumen de ventas del día, semana y mes.
- Historial con comprobante imprimible.
- Descarga de reportes CSV de ventas y catálogo.
- Respaldo de productos y ventas en JSON, con opción para restaurarlo.

## Datos locales

Los productos y ventas se guardan en el almacenamiento local del navegador en el dispositivo donde se usa la aplicación. No se sincronizan entre dispositivos. Usa **Crear respaldo** periódicamente y guarda el archivo fuera del navegador. Los costos de productos de muestra son estimados: edítalos antes de usar las ganancias como cifras reales.
