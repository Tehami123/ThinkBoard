import mongoose, { connect } from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
       console.log("MongoDB connected Successfully");
    } catch (error) {
        console.log("Failed to connect to mongodb",error);
        process.exit(1); //means exit failure
        
    }
}