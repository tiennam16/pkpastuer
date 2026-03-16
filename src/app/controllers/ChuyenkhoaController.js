const Course = require('../models/Course');
const Chuyenkhoa = require('../models/Chuyenkhoa');
const { multipleMongooseToObject } = require('../../util/mongoose');

class ChuyenkhoaController {
    async index(req, res, next) {
        try {
            // show list of specialities (Chuyenkhoa) instead of courses
            const chuyenkhoas = await Chuyenkhoa.find({});
            res.render('chuyenkhoa', {
                chuyenkhoas: multipleMongooseToObject(chuyenkhoas),
            });
        } catch (err) {
            next(err); // Nếu có lỗi thì đẩy sang middleware xử lý lỗi
        }
    }

    khoath(req, res, next) {
        Chuyenkhoa.findOne({ slug: req.params.slug })
            .then((chuyenkhoa) => {
                if (!chuyenkhoa) {
                    return res.status(404).render('404');
                }
                res.render('chuyenkhoas/khoath', {
                    chuyenkhoa: chuyenkhoa.toObject(),
                });
            })
            .catch(next);
    }
}

// Bắt buộc phải export ra một Instance (có chữ new)
module.exports = new ChuyenkhoaController();
