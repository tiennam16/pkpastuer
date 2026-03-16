const Course = require('../models/Course');
const { multipleMongooseToObject } = require('../../util/mongoose');

class CourseController {
    show(req, res, next) {
        Course.findOne({ slug: req.params.slug })
            .then((course) => {
                res.render('courses/show', { course: course.toObject() });
            })
            .catch(next);
    }

    //[POST] /courses/store
    create(req, res, next) {
        Course.find({})
            .then((courses) => {
                res.render('courses/create', {
                    courses: multipleMongooseToObject(courses),
                });
            })
            .catch(next);
    }
    store(req, res, next) {
        const formData = req.body;

        // Chỉ tạo link ảnh nếu videoid tồn tại, tránh lỗi undefined
        if (formData.videoid) {
            formData.image = `https://img.youtube.com/vi/${formData.videoid}/sddefault.jpg`;
        }
        const course = new Course(formData);
        course
            .save()
            .then(() => res.redirect('/'))
            .catch((error) => {
                // Xử lý lỗi nếu cần thiết
                console.error('Error saving course:', error);
                res.status(500).send('Internal Server Error');
            });
    }
    // [GET] /courses/:id/edit
    edit(req, res, next) {
        Course.findById(req.params.id)
            .then((course) => {
                res.render('courses/edit', {
                    course: course ? course.toObject() : course,
                });
            })
            .catch(next);
    }
    // [PUT] /courses/:id
    update(req, res, next) {
        const formData = req.body;

        // Chỉ tạo link ảnh nếu videoid tồn tại, tránh lỗi undefined
        if (formData.videoid) {
            formData.image = `https://img.youtube.com/vi/${formData.videoid}/sddefault.jpg`;
        }

        Course.updateOne({ _id: req.params.id }, formData)
            .then(() => res.redirect('/'))
            .catch(next);
    }
    // [DELETE] /courses/:id
    delete(req, res, next) {
        Course.deleteOne({ _id: req.params.id })
            .then(() => res.redirect('/'))
            .catch(next);
    }
    // [POST] /courses/handle-form-actions
    handleFormActions(req, res, next) {
        switch (req.body.action) {
            case 'delete':
                Course.deleteMany({ _id: { $in: req.body.courseid } })
                    .then(() => res.redirect('/'))
                    .catch(next);
                break;
            default:
                res.json({ message: 'Hành động không hợp lệ!' });
        }
    }
}

module.exports = new CourseController();
