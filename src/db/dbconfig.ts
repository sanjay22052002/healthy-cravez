
import mongoose from "mongoose";

const connectDB = async () => {
 try {
    await mongoose.connect(process.env.MONGO_URI as string)
    console.log("conected")
 } catch (error) {
    console.log(error);
 }
}

export default connectDB;