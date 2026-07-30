// productRoutes.js
import express from 'express';
import {
  createProduct,
  getProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';

const router = express.Router();

// Create product
router.post('/add', createProduct);

// Get all products
router.get('/', getProduct);

// Update product by ID
router.put('/update/:id', updateProduct);

// Delete product by ID
router.delete('/delete/:id', deleteProduct);

export default router;


