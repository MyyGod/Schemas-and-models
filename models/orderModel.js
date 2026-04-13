const mongoose = require("mongoose");

const orderSchema = mongoose.Schema(
  {
    orderId: {
      type: Number,
      required: [true, "必须填写订单编号"]
    },
    orderDate: {
      type: Date,
      required: [true, "必须填写订单日期"]
    },
    supplierId: {
      type: Number,
      ref: "Suppliers",
      required: true
    },
    productId: {
      type: Number,
      ref: "Products",
      required: true
    },
    quantity: {
      type: Number,
      required: [true, "必须填写供货数量"]
    },
    totalPrice: {
      type: Number,
      required: [true, "必须填写订单总金额"]
    }
  }
);

module.exports = mongoose.model("Orders", orderSchema, "Orders");