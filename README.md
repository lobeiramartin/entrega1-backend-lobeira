Backend Ecommerce

Tecnologías:
- Node.js, Express, MongoDB, Handlebars, Socket.io

Instalación:
1. npm install
2. npm start

Endpoints:
- GET /products → listado con filtros y paginación
- GET /products/:pid → detalle de producto
- POST /api/carts → crear carrito
- POST /api/carts/:cid/product/:pid → agregar producto al carrito
- GET /carts/:cid → ver carrito

Notas:
- Base de datos: mongodb://localhost:27017/ecommerce
- Insertar productos y carritos desde MongoDB Compass
- Botón "Agregar al carrito" requiere un carrito creado

Autor
Martín Lobeira Entrega Final Backend