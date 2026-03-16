const express = require('express');
const router = express.Router();

const chuyenkhoasController = require('../app/controllers/ChuyenkhoasController');

// Specific routes FIRST
router.get('/create', chuyenkhoasController.create);
router.post('/store', chuyenkhoasController.store);
router.get('/:id/edit', chuyenkhoasController.edit);
router.put('/:id', chuyenkhoasController.update);
router.post('/handle-form-actions', chuyenkhoasController.handleFormActions);
router.delete('/:id', chuyenkhoasController.delete);

// Dynamic routes LAST (/:slug, /:id)
router.get('/:slug', chuyenkhoasController.khoath);
router.get('/', chuyenkhoasController.index);

module.exports = router;
