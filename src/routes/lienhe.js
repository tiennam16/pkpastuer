const express = require('express');
const router = express.Router();

const lienheController = require('../app/controllers/LienheController');

router.get('/', lienheController.index);

module.exports = router;
