import express from 'express';
import { Server } from 'socket.io';
import { create } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';

import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import viewsRouter from './routes/views.router.js';
import ProductDAO from './dao/ProductDAO.js';

const app = express();
const httpServer = app.listen(8080, () => {
  console.log('Servidor escuchando en puerto 8080');
});
const io = new Server(httpServer);

mongoose.connect('mongodb://localhost:27017/ecommerce', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error de conexión a MongoDB:', err));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const hbs = create({
  extname: '.handlebars',
  helpers: {
    eq: (a, b) => a === b
  }
});
app.engine('.handlebars', hbs.engine);
app.set('view engine', '.handlebars');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);
app.use('/', viewsRouter);

const productDAO = new ProductDAO();

io.on('connection', async socket => {
  const products = await productDAO.getAll({});
  socket.emit('productList', products.docs);

  socket.on('addProduct', async data => {
    await productDAO.addProduct(data);
    const updated = await productDAO.getAll({});
    io.emit('productList', updated.docs);
  });

  socket.on('deleteProduct', async id => {
    await productDAO.deleteProduct(id);
    const updated = await productDAO.getAll({});
    io.emit('productList', updated.docs);
  });
});

export { io };