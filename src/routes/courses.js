const express = require('express');
const router = express.Router();

const courseController = require('../app/controllers/CourseController');

router.get('/create', courseController.create);
router.post('/store', courseController.store); // Đảm bảo rằng phương thức store đã được định nghĩa trong CourseController;
router.get('/:slug', courseController.show); // Đảm bảo rằng phương thức show đã được định nghĩa trong CourseController;
router.get('/:id/edit', courseController.edit);
router.post('/handle-form-actions', courseController.handleFormActions);
router.put('/:id', courseController.update);
router.delete('/:id', courseController.delete);

module.exports = router;
