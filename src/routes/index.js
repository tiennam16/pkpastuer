const newRouter = require('./news');
const meRouter = require('./me');
const chuyenkhoasRouter = require('./chuyenkhoas');
const coursesRouter = require('./courses');
const ordersRouter = require('./orders');
const ChuyenkhoaRouter = require('./chuyenkhoa');
const LienheRouter = require('./lienhe');
const DichvuRouter = require('./dichvu');
const siteRouter = require('./site');
const adminRouter = require('./admin');

function route(app) {
    app.use('/news', newRouter);
    app.use('/chuyenkhoa', ChuyenkhoaRouter);
    app.use('/lienhe', LienheRouter);
    app.use('/orders', ordersRouter);
    app.use('/dichvu', DichvuRouter);
    app.use('/me', meRouter);
    app.use('/courses', coursesRouter);
    app.use('/chuyenkhoas', chuyenkhoasRouter);
    app.use('/admin', adminRouter);
    app.use('/', siteRouter);
}

module.exports = route;
