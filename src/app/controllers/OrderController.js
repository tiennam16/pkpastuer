const Order = require('../models/orderbook');
const { mongooseToObject } = require('../../util/mongoose');

class OrderController {
    ordershow(req, res, next) {
        // Schema Order hiện tại không có trường slug; dùng _id để tìm
        Order.findById(req.params.id)
            .then((order) => {
                if (!order) {
                    return res.status(404).send('Order not found');
                }
                res.render('orders/ordershow', { order: order.toObject() });
            })
            .catch(next);
    }

    index(req, res, next) {
        Order.find({})
            .then((orders) => {
                res.render('orders/index', { orders: orders.map(order => order.toObject()) });
            })
            .catch(next);
    }
    //[POST] /orders/store
    store(req, res, next) {
        console.log('Received form data:', req.body); // Debug: xem dữ liệu nhận được

        const formData = req.body;
        const order = new Order(formData);
        order
            .save()
            .then((savedOrder) => {
                console.log('Order saved successfully:', savedOrder); // Debug: xác nhận save thành công
                // Redirect thẳng về trang chi tiết đơn hàng vừa tạo
                res.redirect(`/orders/${savedOrder._id}`);
            })
            .catch((error) => {
                // Xử lý lỗi nếu cần thiết
                console.error('Error saving order:', error);
                res.status(500).send('Internal Server Error');
            });
    }

    // [POST] /orders/handle-form-actions
    handleFormActions(req, res, next) {
        switch (req.body.action) {
            case 'delete':
                Order.deleteMany({ _id: { $in: req.body.orderid } })
                    .then(() => res.redirect('/'))
                    .catch(next);
                break;
            default:
                res.json({ message: 'Hành động không hợp lệ!' });
        }
    }
}

module.exports = new OrderController();
