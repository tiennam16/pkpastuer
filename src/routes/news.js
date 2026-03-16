const express = require('express');
const router = express.Router();

const newsController = require('../app/controllers/NewsController');

router.get('/', newsController.index);
router.get('/:slug', newsController.show); // detail page for a specific news/course

module.exports = router;
