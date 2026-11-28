import express from 'express';
import { createConsult, createOrder, createOrderA, deleteOrder, getOrderData, updateOrder } from '../controllers/orderControllers.js';
import adminAuth from '../middleware/adminAuth.js';

const orderRouter = express.Router();

orderRouter.get('/data', adminAuth, getOrderData);
orderRouter.post('/create-order', createOrder);
orderRouter.post('/create-orderA', createOrderA);
orderRouter.post('/consult', createConsult);
orderRouter.put('/update-order', adminAuth, updateOrder);
orderRouter.post('/delete-order', adminAuth, deleteOrder);

export default orderRouter;
// HTTP routes for creating and managing storefront orders.