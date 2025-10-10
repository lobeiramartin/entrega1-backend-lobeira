# inksumos_backend
Inksumos Backend - Segunda Entrega
Servidor backend desarrollado con Node.js y Express para gestionar productos y carritos de compra. La persistencia se realiza mediante archivos JSON.

En esta segunda entrega se incorpora el motor de plantillas Handlebars y la funcionalidad de WebSockets para actualizar vistas en tiempo real.

Tecnologías utilizadas
Node.js

Express

Express-Handlebars

Socket.io

JavaScript ES Modules

Instalación
Clonar el repositorio:

Código
git clone https://github.com/lobeiramartin/entrega2-backend-lobeira.git
Instalar dependencias:

Código
npm install
Ejecutar el servidor:

Código
node src/app.js
Endpoints
API REST
GET /api/products

POST /api/products

PUT /api/products/:id

DELETE /api/products/:id

POST /api/carts

GET /api/carts/:cid

POST /api/carts/:cid/product/:pid

Vistas
GET / Renderiza home.handlebars con la lista de productos actual.

GET /realtimeproducts Renderiza realTimeProducts.handlebars, que muestra los productos en tiempo real y permite agregar o eliminar productos mediante WebSocket.

Funcionalidad en tiempo real
La vista realTimeProducts.handlebars se conecta al servidor mediante Socket.io.. Cada vez que se agrega o elimina un producto, la lista se actualiza automáticamente sin necesidad de recargar la página.

Formularios en la vista dinámica
Formulario para agregar productos: envía los datos mediante WebSocket (addProduct)

Formulario para eliminar productos por ID: envía el ID mediante WebSocket (deleteProduct)

Consideraciones
El motor de plantillas Handlebars está configurado con un layout principal (main.handlebars)

La persistencia de productos se realiza en products.json

El servidor WebSocket emite actualizaciones a todos los clientes conectados

Autor
Martín Lobeira Segunda Entrega Backend - Backend con Express y WebSockets