require('dotenv').config();
const connectDB = require('./config/database');

async function testDB() {
    try {
        await connectDB();
        console.log('✅ MongoDB connection test: SUCCESS');
        process.exit(0);
    } catch (error) {
        console.log('❌ MongoDB connection test: FAILED');
        console.error(error);
        process.exit(1);
    }
}

testDB();