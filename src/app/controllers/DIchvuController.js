const Course = require('../models/Course');
const { multipleMongooseToObject } = require('../../util/mongoose');

class DichvuController {
    async index(req, res, next) {
        try {
            const courses = await Course.find({}); // Sử dụng .lean() để biến đổi dữ liệu sang JS thuần một cách an toàn
            res.render('dichvu', {
                courses: multipleMongooseToObject(courses),
            });
        } catch (err) {
            next(err); // Nếu có lỗi thì đẩy sang middleware xử lý lỗi
        }
    }
}

// Bắt buộc phải export ra một Instance (có chữ new)
module.exports = new DichvuController();
