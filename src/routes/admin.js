const express = require('express');
const router = express.Router();

const AdminController = require('../app/controllers/AdminController');
const { requireAuth } = require('../middleware/auth');

// Login routes (không cần auth)
router.get('/login', AdminController.showLogin);
router.post('/login', AdminController.login);
router.get('/logout', AdminController.logout);

// Protected routes
router.use(requireAuth); // Áp dụng middleware cho tất cả routes sau

router.get('/', AdminController.index);

// Chuyenkhoas
router.get('/chuyenkhoas', AdminController.chuyenkhoas);
router.get('/chuyenkhoas/add', AdminController.addChuyenkhoa);
router.post('/chuyenkhoas/add', AdminController.storeChuyenkhoa);
router.get('/chuyenkhoas/:id/edit', AdminController.editChuyenkhoa);
router.put('/chuyenkhoas/:id', AdminController.updateChuyenkhoa);
router.delete('/chuyenkhoas/:id', AdminController.deleteChuyenkhoa);

// Courses -> News
router.get('/news', AdminController.news);
router.get('/news/add', AdminController.addNews);
router.post('/news/add', AdminController.storeNews);
router.get('/news/:id/edit', AdminController.editNews);
router.put('/news/:id', AdminController.updateNews);
router.delete('/news/:id', AdminController.deleteNews);

// Orders
router.get('/orders', AdminController.orders);
router.get('/orders/add', AdminController.addOrder);
router.post('/orders/add', AdminController.storeOrder);
router.get('/orders/:id/edit', AdminController.editOrder);
router.put('/orders/:id', AdminController.updateOrder);
router.delete('/orders/:id', AdminController.deleteOrder);

module.exports = router;