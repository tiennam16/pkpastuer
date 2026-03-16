const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const Chuyenkhoa = new Schema({
    name: { type: String, required: true, maxlength: 255 },
    description1: { type: String }, // renamed field to match DB
    image1: { type: String },
    slug: { type: String, required: true },
    videoid: { type: String, default: '' },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Chuyenkhoa', Chuyenkhoa);
