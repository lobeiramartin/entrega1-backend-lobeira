import express from 'express';
import { Server } from 'socket.io';
import { create } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';

import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import viewsRouter from './routes/views.router.js';
import ProductManager from './managers/ProductManager.js';

const app = express();
const httpServer = app.listen(8080, () => {
  console.log('Servidor escuchando en puerto 8080');
});
const io = new Server(httpServer);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const hbs = create({ extname: '.handlebars' });
app.engine('.handlebars', hbs.engine);
app.set('view engine', '.handlebars');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);
app.use('/', viewsRouter);

const productManager = new ProductManager('./src/data/products.json');

io.on('connection', async socket => {
  const products = await productManager.getAll();
  socket.emit('productList', products);

  socket.on('addProduct', async data => {
    await productManager.addProduct(data);
    const updated = await productManager.getAll();
    io.emit('productList', updated);
  });

  socket.on('deleteProduct', async id => {
    await productManager.deleteProduct(id);
    const updated = await productManager.getAll();
    io.emit('productList', updated);
  });
});

export { io };
