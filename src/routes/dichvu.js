const express = require('express');
const router = express.Router();

const dichvuController = require('../app/controllers/DichvuController');

router.get('/', dichvuController.index);

module.exports = router;
