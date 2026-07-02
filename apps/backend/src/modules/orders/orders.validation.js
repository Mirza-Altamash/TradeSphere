const { z } = require('zod');

const createOrderSchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Name is required' }).min(1, 'Name cannot be empty'),
    qty: z.number({ required_error: 'Quantity is required' }).int().positive('Quantity must be a positive integer'),
    price: z.number({ required_error: 'Price is required' }).positive('Price must be a positive number'),
    mode: z.enum(['BUY', 'SELL'], { required_error: 'Mode must be BUY or SELL' }),
  }),
});

module.exports = {
  createOrderSchema,
};
