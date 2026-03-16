const Course = require('../models/Course');
const { multipleMongooseToObject } = require('../../util/mongoose');

class NewsController {
    // [GET] /news
    async index(req, res, next) {
        try {
            const courses = await Course.find({}); // Sử dụng .lean() để biến đổi dữ liệu sang JS thuần một cách an toàn
            res.render('news', { courses: multipleMongooseToObject(courses) });
        } catch (err) {
            next(err); // Nếu có lỗi thì đẩy sang middleware xử lý lỗi
        }
    }

    // [GET] /news/:slug
    async show(req, res, next) {
        try {
            const course = await Course.findOne({ slug: req.params.slug });
            if (!course) {
                return res.status(404).render('404');
            }
            res.render('news/show', { course: course.toObject() });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new NewsController();
