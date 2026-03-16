const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const Order = new Schema({
    name: { type: String, required: true },
    ngaysinh: { type: Date, required: true },
    diachi: { type: String, required: true },
    sdt: { type: String, required: true },
    loaikhams: { type: String, required: true },
    ngaydat: { type: Date, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Order', Order);
