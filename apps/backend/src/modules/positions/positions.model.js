const mongoose = require('mongoose');
const { Schema } = mongoose;

const positionsSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: false // temporarily false to preserve legacy demo data
  },
  product: String,
  name: String,
  qty: Number,
  avg: Number,
  price: Number,
  net: String,
  day: String,
  isLoss: Boolean,
}, { timestamps: true });

const PositionsModel = mongoose.model('position', positionsSchema);

module.exports = { PositionsModel };
