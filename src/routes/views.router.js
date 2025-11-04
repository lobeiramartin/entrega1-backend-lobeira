import { Router } from 'express';
import ProductDAO from '../dao/ProductDAO.js';
import CartDAO from '../dao/CartDAO.js';

const router = Router();
const productDAO = new ProductDAO();
const cartDAO = new CartDAO();

router.get('/', async (req, res) => {
  try {
    const result = await productDAO.getAll({ limit: 10, page: 1 });
    res.render('home', { products: result.docs });
  } catch {
    res.status(500).send('Error al cargar productos');
  }
});

router.get('/realtimeproducts', (req, res) => {
  res.render('realTimeProducts');
});

router.get('/products', async (req, res) => {
  const { limit = 10, page = 1, sort, query } = req.query;

  try {
    const result = await productDAO.getAll({
      limit: parseInt(limit),
      page: parseInt(page),
      sort,
      query
    });

      res.render('products', {
    products: result.docs.map(p => ({
      _id: p._id,
      title: p.title,
      description: p.description,
      price: p.price,
      stock: p.stock,
      category: p.category
    })),
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
    prevPage: result.prevPage,
    nextPage: result.nextPage,
    page: result.page,
    totalPages: result.totalPages,
    limit,
    sort,
    query
  });
  } catch {
    res.status(500).send('Error al cargar productos paginados');
  }
});

router.get('/products/:pid', async (req, res) => {
  try {
    const product = await productDAO.getById(req.params.pid);
    if (!product) return res.status(404).send('Producto no encontrado');
    res.render('productDetail', { product });
  } catch {
    res.status(500).send('Error al cargar el producto');
  }
});

router.get('/carts/:cid', async (req, res) => {
  try {
    const cart = await cartDAO.getCartById(req.params.cid);
    if (!cart) return res.status(404).send('Carrito no encontrado');
    res.render('cartDetail', { cart });
  } catch {
    res.status(500).send('Error al cargar el carrito');
  }
});

export default router;