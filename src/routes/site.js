const express = require('express');
const router = express.Router();

// Đảm bảo đường dẫn này trỏ đúng đến file SiteController.js
// Nếu file là SiteController.js thì phải require đúng tên đó
const siteController = require('../app/controllers/SiteController');

router.get('/', siteController.index);

module.exports = router;
