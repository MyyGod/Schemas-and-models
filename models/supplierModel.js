const mongoose = require("mongoose");

// 完全匹配你的数据库字段
const supplierSchema = mongoose.Schema(
  {
    _id: {
      type: Number, // 你的数据库供应商ID是数字类型，不是ObjectId
      required: true
    },
    fullName: {
      type: String,
      required: [true, "必须填写供应商全称"]
    },
    phone: {
      type: String,
      required: [true, "必须填写供应商联系电话"]
    },
    city: {
      type: String,
      required: [true, "必须填写供应商所在城市"]
    },
    country: {
      type: String,
      required: [true, "必须填写供应商所在国家"]
    }
  }
);

// 保留你原有的导出格式，强制指定集合名
module.exports = mongoose.model("Suppliers", supplierSchema, "Suppliers");