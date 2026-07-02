const express = require('express');
const router = express.Router();
const ordersController = require('./orders.controller');
const validateRequest = require('../../middleware/validateRequest');
const requireAuth = require('../../middleware/requireAuth');
const { createOrderSchema } = require('./orders.validation');

router.post('/newOrder', requireAuth, validateRequest(createOrderSchema), ordersController.createNewOrder);
router.get('/allOrders', requireAuth, ordersController.getAllOrders);

module.exports = router;
