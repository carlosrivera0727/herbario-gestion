# Herbario · Gestión de tienda

Aplicación web para administrar productos, inventario y ventas de una tienda de hierbas y productos naturales. La interfaz y la lógica están separadas en archivos para que sea más fácil encontrar y ampliar cada función.

## Estructura del proyecto

- `index.html`: estructura de las pantallas y carga de módulos.
- `estilos.css`: diseño adaptable a computadora y celular.
- `almacenamiento.js`: catálogo inicial, estado y guardado local en el navegador.
- `crud-productos.js`: crear, consultar, editar y guardar productos.
- `crud-ventas.js`: carrito, registro de ventas y descuento de stock.
- `dashboard.js`: resumen, métricas semanales y mensuales, y alertas de stock.
- `reportes.js`: historial de ventas.
- `mejoras-productos.js`: costos, vencimientos y proveedores.
- `mejoras-ventas.js`: cálculo de ganancias al registrar ventas.
- `mejoras-reportes.js`: reportes CSV, comprobantes y respaldo/restauración.
- `app.js`: navegación, utilidades y coordinación entre pantallas.
- `iniciar.js`: prepara la interfaz al abrir la página.
- `tienda.html`: acceso compatible que abre la página principal.

## Cómo abrirla

Descarga el repositorio como ZIP, descomprímelo y abre `index.html`. Mantén los archivos juntos en la misma carpeta. También puedes usar GitHub Pages para verla desde un enlace web.

## Funciones

- Catálogo con búsqueda, categorías, precio, costo y existencias.
- Registro de proveedores, contacto y fecha de vencimiento.
- Alertas de poco stock y productos próximos a vencer.
- Registro de ventas por efectivo, Yape/Plin, tarjeta o transferencia.
- Descuento automático del inventario y cálculo de ganancia estimada.
- Resumen de ventas del día, semana y mes.
- Historial con comprobante imprimible.
- Descarga de reportes CSV de ventas y catálogo.
- Respaldo y restauración de los datos en JSON.

## Datos locales

Los productos y ventas se guardan en el almacenamiento local del navegador del dispositivo donde se usa la aplicación. No se sincronizan entre dispositivos. Usa **Crear respaldo** periódicamente y guarda el archivo fuera del navegador. Los costos de productos de muestra son estimados: edítalos antes de tomar decisiones usando las ganancias.

## Nube y despliegue

Consulta [DEPLOY-VERCEL-SUPABASE.md](DEPLOY-VERCEL-SUPABASE.md) para conectar Supabase y desplegar en Vercel. Ejecuta [supabase-schema.sql](supabase-schema.sql) en el SQL Editor de Supabase antes de iniciar sesión en la versión publicada.
