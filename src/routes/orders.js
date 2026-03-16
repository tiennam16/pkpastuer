const express = require('express');
const router = express.Router();

const orderController = require('../app/controllers/OrderController');

router.post('/store', orderController.store); // Đảm bảo rằng phương thức store đã được định nghĩa trong OrderController;

// Nếu truy cập /orders/ordershow (từ link cũ), hiển thị giao diện chung thay vì gây CastError
router.get('/ordershow', (req, res) => {
    return res.render('orders/ordershow', { order: null });
});

// Sử dụng ID MongoDB (_id) để xem chi tiết đơn hàng
router.get('/:id', orderController.ordershow); // https://localhost:3000/orders/:id

// Route mới: xem danh sách tất cả đơn hàng
router.get('/', orderController.index);

router.post('/handle-form-actions', orderController.handleFormActions);

module.exports = router;
