const Course = require('../models/Course');
const { multipleMongooseToObject } = require('../../util/mongoose');

class SiteController {
    async index(req, res, next) {
        try {
            const courses = await Course.find({});
            res.render('home', {
                // Đảm bảo render file 'home'
                courses: multipleMongooseToObject(courses),
            });
        } catch (err) {
            next(err);
        }
    }
    // [GET] /search
    search(req, res) {
        res.render('search');
    }
}

module.exports = new SiteController();
