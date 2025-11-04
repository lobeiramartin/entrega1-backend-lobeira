import { Router } from 'express';
import CartDAO from '../dao/CartDAO.js';

const router = Router();
const cartDAO = new CartDAO();

router.post('/:cid/product/:pid', async (req, res) => {
  try {
    const updatedCart = await cartDAO.addProductToCart(req.params.cid, req.params.pid);
    if (!updatedCart) return res.status(404).send('Carrito no encontrado');
    res.redirect(`/carts/${req.params.cid}`);
  } catch (error) {
    res.status(500).send('Error al agregar producto al carrito');
  }
});

router.get('/:cid', async (req, res) => {
  try {
    const cart = await cartDAO.getCartById(req.params.cid);
    if (!cart) return res.status(404).send('Carrito no encontrado');
    res.render('cartDetail', { cart });
  } catch (error) {
    res.status(500).send('Error al obtener el carrito');
  }
});

export default router;