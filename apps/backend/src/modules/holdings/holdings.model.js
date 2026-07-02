const mongoose = require('mongoose');
const { Schema } = mongoose;

const holdingsSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: false // temporarily false to preserve legacy demo data
  },
  name: String,
  qty: Number,
  avg: Number,
  price: Number,
  net: String,
  day: String,
}, { timestamps: true });

const HoldingsModel = mongoose.model('holding', holdingsSchema);

module.exports = { HoldingsModel };
