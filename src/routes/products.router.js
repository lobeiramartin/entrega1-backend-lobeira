import { Router } from 'express';
import ProductDAO from '../dao/ProductDAO.js';

const router = Router();
const productDAO = new ProductDAO();

router.get('/', async (req, res) => {
  const { limit = 10, page = 1, sort, query } = req.query;

  try {
    const result = await productDAO.getAll({
      limit: parseInt(limit),
      page: parseInt(page),
      sort,
      query
    });

    const { docs, totalPages, hasPrevPage, hasNextPage, prevPage, nextPage } = result;

    res.json({
      status: 'success',
      payload: docs,
      totalPages,
      prevPage,
      nextPage,
      page: result.page,
      hasPrevPage,
      hasNextPage,
      prevLink: hasPrevPage ? `/api/products?limit=${limit}&page=${prevPage}` : null,
      nextLink: hasNextPage ? `/api/products?limit=${limit}&page=${nextPage}` : null
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

router.get('/:pid', async (req, res) => {
  try {
    const product = await productDAO.getById(req.params.pid);
    if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el producto' });
  }
});

router.post('/', async (req, res) => {
  try {
    const newProduct = await productDAO.addProduct(req.body);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el producto' });
  }
});

router.put('/:pid', async (req, res) => {
  try {
    const updated = await productDAO.updateProduct(req.params.pid, req.body);
    if (!updated) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el producto' });
  }
});

router.delete('/:pid', async (req, res) => {
  try {
    const deleted = await productDAO.deleteProduct(req.params.pid);
    res.json(deleted);
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el producto' });
  }
});

export default router;