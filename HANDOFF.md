# Infinite Marquee

## Cambio realizado

Se agregó una cinta continua de tarjetas en la página de inicio de Madridista Store. Las tarjetas muestran accesos a catálogo, carrito, checkout y pedidos.

## Archivos

- `frontend/src/components/InfiniteMarquee.jsx`: componente reutilizable con duplicado accesible de tarjetas.
- `frontend/src/index.css`: animación lineal, pausa por hover/foco, máscara lateral y alternativa para movimiento reducido.
- `frontend/src/pages/HomePage.jsx`: datos de ejemplo e integración debajo de la portada.

## Accesibilidad

La segunda copia tiene `aria-hidden="true"` y sus enlaces no entran al foco. La animación se pausa al pasar el cursor o navegar con teclado y se desactiva para usuarios con movimiento reducido.
