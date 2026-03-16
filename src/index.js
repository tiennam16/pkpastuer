const path = require('path');
const express = require('express');
const morgan = require('morgan');
const handlebars = require('express-handlebars');
const methodOverride = require('method-override');
const session = require('express-session');
const app = express();
const port = 3000;

const route = require('./routes');
const db = require('./config/db');

app.use(
    express.urlencoded({
        extended: true,
    }),
);

app.use(express.json());

app.use(methodOverride('_method'));

// Session middleware
app.use(session({
    secret: 'admin-secret-key-2024', // Thay bằng key bảo mật
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set true nếu dùng HTTPS
}));

// Connect to DB
db.connect();

// Static files middleware

app.use(express.static(path.join(__dirname, 'public')));

app.use(morgan('combined'));

//Template engine
app.engine('handlebars', handlebars.engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'resources', 'views'));

// Routes init
route(app);

app.listen(port, () => {
    console.log(` App listening at http://localhost:${port}`);
});
