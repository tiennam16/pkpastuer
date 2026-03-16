const mongoose = require('mongoose');
const User = require('./src/app/models/User');

async function forceCreateAdmin() {
    try {
        await mongoose.connect('mongodb://localhost:27017/education_dev');
        
        // Delete existing admin
        await User.deleteOne({ username: 'admin' });
        console.log('Existing admin deleted');
        
        const adminUser = new User({
            username: 'admin',
            password: 'admin123'
        });
        
        await adminUser.save();
        console.log('✅ Admin recreated: username "admin", password "admin123"');
        
    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        await mongoose.connection.close();
    }
}

forceCreateAdmin();
