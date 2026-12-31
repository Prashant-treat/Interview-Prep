import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected");
    } catch (err) {
        console.error("Error connecting to MongoDB", err);
        process.exit(1);
    }
};


// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await mongoose.connection.close();
}

export default connectDB;
