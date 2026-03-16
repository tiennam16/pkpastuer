const mongoose = require('mongoose');
const User = require('./src/app/models/User');

async function createAdminUser() {
    try {
        await mongoose.connect('mongodb://localhost:27017/education_dev');

        // Kiểm tra xem user đã tồn tại chưa
        const existingUser = await User.findOne({ username: 'admin' });
        if (existingUser) {
            console.log('Admin user already exists!');
            return;
        }

        const adminUser = new User({
            username: 'admin',
            password: 'admin123', // Sẽ được hash tự động
            role: 'admin'
        });

        await adminUser.save();
        console.log('Admin user created successfully!');
        console.log('Username: admin');
        console.log('Password: admin123');

    } catch (error) {
        console.error('Error creating admin user:', error);
    } finally {
        await mongoose.connection.close();
    }
}

createAdminUser();