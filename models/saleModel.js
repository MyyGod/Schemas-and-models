const mongoose = require("mongoose");

const saleSchema = mongoose.Schema(
  {
    date: {
      type: Date,
      required: [true, "必须填写销售日期"]
    },
    productId: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    },
    productName: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: [true, "必须填写销售数量"]
    },
    unitPrice: {
      type: Number,
      required: true
    },
    totalPrice: {
      type: Number,
      required: true
    }
  }
);

module.exports = mongoose.model("Sales", saleSchema, "Sales");