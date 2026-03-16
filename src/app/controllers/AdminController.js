const Chuyenkhoa = require('../models/Chuyenkhoa');
const Course = require('../models/Course');
const Order = require('../models/orderbook');
const User = require('../models/User');
const { mongooseToObject } = require('../../util/mongoose');

class AdminController {
    // Login
    showLogin(req, res) {
        res.render('admin/login');
    }

    async login(req, res) {
        const { username, password } = req.body;
        try {
            const user = await User.findOne({ username });
            console.log('User found:', !!user ? user.username : 'null');
            if (!user) {
                console.log('Login fail: username not found');
                return res.render('admin/login', { error: 'Tên đăng nhập không tồn tại' });
            }


            const isMatch = await user.comparePassword(password);
            console.log('Password match:', isMatch);
            if (!isMatch) {
                console.log('Login fail: password mismatch');
                return res.render('admin/login', { error: 'Mật khẩu không đúng' });
            }


            req.session.user = user;
            console.log('Session set for user:', user.username);
            req.session.save((err) => {

                if (err) {
                    console.log('Session save error:', err);
                    return res.render('admin/login', { error: 'Có lỗi xảy ra, vui lòng thử lại' });
                }
                res.redirect('/admin');
            });
        } catch (error) {
            res.render('admin/login', { error: 'Có lỗi xảy ra, vui lòng thử lại' });
        }
    }

    logout(req, res) {
        req.session.destroy(err => {
            if (err) {
                console.log(err);
            }
            res.redirect('/admin/login');
        });
    }

    // Trang chủ admin
    index(req, res) {
        res.render('admin/index');
    }

    // Chuyenkhoas
    chuyenkhoas(req, res, next) {
        Chuyenkhoa.find({})
            .then(chuyenkhoas => {
                res.render('admin/chuyenkhoas', { chuyenkhoas: chuyenkhoas.map(c => c.toObject()) });
            })
            .catch(next);
    }

    addChuyenkhoa(req, res) {
        res.render('admin/add-chuyenkhoa');
    }

    storeChuyenkhoa(req, res, next) {
        const chuyenkhoa = new Chuyenkhoa(req.body);
        chuyenkhoa.save()
            .then(() => res.redirect('/admin/chuyenkhoas'))
            .catch(next);
    }

    editChuyenkhoa(req, res, next) {
        Chuyenkhoa.findById(req.params.id)
            .then(chuyenkhoa => {
                res.render('admin/edit-chuyenkhoa', { chuyenkhoa: chuyenkhoa.toObject() });
            })
            .catch(next);
    }

    updateChuyenkhoa(req, res, next) {
        Chuyenkhoa.updateOne({ _id: req.params.id }, req.body)
            .then(() => res.redirect('/admin/chuyenkhoas'))
            .catch(next);
    }

    deleteChuyenkhoa(req, res, next) {
        Chuyenkhoa.deleteOne({ _id: req.params.id })
            .then(() => res.redirect('/admin/chuyenkhoas'))
            .catch(next);
    }

    // Courses -> News
    news(req, res, next) {
        Course.find({})
            .then(news => {
                res.render('admin/news', { news: news.map(c => c.toObject()) });
            })
            .catch(next);
    }

    addNews(req, res) {
        res.render('admin/add-news');
    }

    storeNews(req, res, next) {
        const news = new Course(req.body);
        news.save()
            .then(() => res.redirect('/admin/news'))
            .catch(next);
    }

    editNews(req, res, next) {
        Course.findById(req.params.id)
            .then(news => {
                res.render('admin/edit-news', { news: news.toObject() });
            })
            .catch(next);
    }

    updateNews(req, res, next) {
        Course.updateOne({ _id: req.params.id }, req.body)
            .then(() => res.redirect('/admin/news'))
            .catch(next);
    }

    deleteNews(req, res, next) {
        Course.deleteOne({ _id: req.params.id })
            .then(() => res.redirect('/admin/news'))
            .catch(next);
    }

    // Orders
    orders(req, res, next) {
        Order.find({})
            .then(orders => {
                res.render('admin/orders', { orders: orders.map(o => o.toObject()) });
            })
            .catch(next);
    }

    addOrder(req, res) {
        res.render('admin/add-order');
    }

    storeOrder(req, res, next) {
        const order = new Order(req.body);
        order.save()
            .then(() => res.redirect('/admin/orders'))
            .catch(next);
    }

    editOrder(req, res, next) {
        Order.findById(req.params.id)
            .then(order => {
                res.render('admin/edit-order', { order: order.toObject() });
            })
            .catch(next);
    }

    updateOrder(req, res, next) {
        Order.updateOne({ _id: req.params.id }, req.body)
            .then(() => res.redirect('/admin/orders'))
            .catch(next);
    }

    deleteOrder(req, res, next) {
        Order.deleteOne({ _id: req.params.id })
            .then(() => res.redirect('/admin/orders'))
            .catch(next);
    }
}

module.exports = new AdminController();