const mongoose = require('mongoose');
const { Schema } = mongoose;

const ordersSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: false // temporarily false to preserve legacy behavior where orders don't have users
  },
  name: String,
  qty: Number,
  price: Number,
  mode: String,
}, { timestamps: true });

const OrdersModel = mongoose.model('order', ordersSchema);

module.exports = { OrdersModel };
