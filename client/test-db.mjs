import mongoose from 'mongoose';
// import dotenv from 'dotenv';
import path from 'path';

// dotenv.config({ path: path.join(process.cwd(), '.env.local') });

const mongodbUrl = process.env.MONGODB_URL;

async function testConnection() {
    if (!mongodbUrl) {
        console.error('MONGODB_URL is not defined in .env.local');
        process.exit(1);
    }

    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(mongodbUrl);
        console.log('Connected successfully!');
        
        // Try to count users
        const userCount = await mongoose.connection.db.collection('users').countDocuments();
        console.log(`Number of users in database: ${userCount}`);
        
        process.exit(0);
    } catch (error) {
        console.error('Connection error:', error);
        process.exit(1);
    }
}

testConnection();
