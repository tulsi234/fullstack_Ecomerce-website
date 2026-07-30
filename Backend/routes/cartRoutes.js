import express from 'express';
import {
    addToCart,
    removeItem,
     updateQuantity,
     getCart
} from '../controllers/cartController.js';

const router = express.Router();

//ADD ITEM TO CART
router.post('/add', addToCart);

//REMOVE ITEM FROM CART
router.post('/remove', removeItem);

//UPDATE ITEM QUQNtity in CART
router.post('/update', updateQuantity);

//GET USER CART
router.get('/:userId', getCart);

export default router;



