const express = require('express');
const router = express.Router();

const chuyenkhoaController = require('../app/controllers/ChuyenkhoaController');

router.get('/:slug', chuyenkhoaController.khoath); // Đảm bảo rằng phương thức khoath đã được định nghĩa trong ChuyenkhoaController;
router.get('/', chuyenkhoaController.index);

module.exports = router;
