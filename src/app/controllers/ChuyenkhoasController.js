const ChuyenkhoaModel = require('../models/Chuyenkhoa');
const { multipleMongooseToObject } = require('../../util/mongoose');

class ChuyenkhoasController {
    async index(req, res, next) {
        try {
            const chuyenkhoas = await ChuyenkhoaModel.find({}); // Sử dụng .lean() để biến đổi dữ liệu sang JS thuần một cách an toàn
            res.render('chuyenkhoa', {
                chuyenkhoas: multipleMongooseToObject(chuyenkhoas),
            });
        } catch (err) {
            next(err); // Nếu có lỗi thì đẩy sang middleware xử lý lỗi
        }
    }

    khoath(req, res, next) {
        const param = req.params.slug;
        console.log('\n=== KHOATH DEBUG ===');
        console.log('Param from URL:', param);

        // Search with regex (case-insensitive, handle encoding issues)
        ChuyenkhoaModel.findOne({
            slug: { $regex: `^${param.trim()}$`, $options: 'i' },
        })
            .then((chuyenkhoa) => {
                console.log('Regex slug search result:', !!chuyenkhoa);
                if (chuyenkhoa) {
                    console.log('Found data:', chuyenkhoa.toObject());
                    console.log(
                        'Description1 from DB:',
                        chuyenkhoa.description1,
                    );
                    console.log('Desciption1 from DB:', chuyenkhoa.desciption1);
                    console.log(
                        'Description1 exists:',
                        !!chuyenkhoa.description1,
                    );
                    console.log(
                        'Desciption1 exists:',
                        !!chuyenkhoa.desciption1,
                    );
                    console.log(
                        'Merged description length:',
                        (
                            chuyenkhoa.description1 ||
                            chuyenkhoa.desciption1 ||
                            ''
                        ).length,
                    );
                    return res.render('chuyenkhoas/khoath', {
                        chuyenkhoa: chuyenkhoa.toObject(),
                    }); // description1 field used in template
                }

                // Nếu không tìm, list all slugs
                return ChuyenkhoaModel.find({})
                    .select('slug name _id')
                    .then((all) => {
                        console.log('All slugs in DB:');
                        all.forEach((item) =>
                            console.log(
                                `  - slug: "${item.slug}", name: "${item.name}"`,
                            ),
                        );
                        res.status(404).render('404');
                    });
            })
            .catch((err) => {
                console.error('Khoath error:', err);
                next(err);
            });
    }

    create(req, res, next) {
        ChuyenkhoaModel.find({})
            .then((chuyenkhoas) => {
                res.render('chuyenkhoas/create', {
                    chuyenkhoas: multipleMongooseToObject(chuyenkhoas),
                });
            })
            .catch(next);
    }

    store(req, res, next) {
        const formData = req.body;

        // Chỉ tạo link ảnh nếu videoid tồn tại, tránh lỗi undefined
        if (formData.videoid) {
            formData.image1 = `https://img.youtube.com/vi/${formData.videoid}/sddefault.jpg`;
        }
        const newChuyenkhoa = new ChuyenkhoaModel(formData);
        newChuyenkhoa
            .save()
            .then(() => res.redirect('/'))
            .catch((error) => {
                // Xử lý lỗi nếu cần thiết
                console.error('Error saving chuyenkhoa:', error);
                res.status(500).send('Internal Server Error');
            });
    }

    edit(req, res, next) {
        ChuyenkhoaModel.findById(req.params.id)
            .then((chuyenkhoa) => {
                res.render('chuyenkhoas/edit', {
                    chuyenkhoa: chuyenkhoa ? chuyenkhoa.toObject() : chuyenkhoa,
                });
            })
            .catch(next);
    }

    update(req, res, next) {
        const formData = req.body;

        // Chỉ tạo link ảnh nếu videoid tồn tại, tránh lỗi undefined
        if (formData.videoid) {
            formData.image1 = `https://img.youtube.com/vi/${formData.videoid}/sddefault.jpg`;
        }

        ChuyenkhoaModel.updateOne({ _id: req.params.id }, formData)
            .then(() => res.redirect('/'))
            .catch(next);
    }

    delete(req, res, next) {
        ChuyenkhoaModel.deleteOne({ _id: req.params.id })
            .then(() => res.redirect('/'))
            .catch(next);
    }

    handleFormActions(req, res, next) {
        switch (req.body.action) {
            case 'delete':
                ChuyenkhoaModel.deleteMany({
                    _id: { $in: req.body.chuyenkhoaid },
                })
                    .then(() => res.redirect('/'))
                    .catch(next);
                break;
            default:
                res.json({ message: 'Hành động không hợp lệ!' });
        }
    }
}
module.exports = new ChuyenkhoasController();
