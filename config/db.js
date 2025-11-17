import mongoose from 'mongoose';

const connectDB = async () => {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`Connected to DB: ${conn.connection.host}`);
    }
    catch(err){
        console.log(`Coonectn error to DB: ${err.message}`);
    }
}
export default connectDB;