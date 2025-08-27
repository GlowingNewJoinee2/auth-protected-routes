import mongoose from "mongoose";

const {DB_URI, NODE_ENV} = process.env;

if (!DB_URI) {
    throw new Error('Please Define the DB_URI in .env file');
}

const connectToDatabase = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log(`Connected to database in ${NODE_ENV} mode`);
    } catch (e) {
        console.error('Error Connecting to Database', e);
        process.exit(1);
    }
}

export default connectToDatabase;