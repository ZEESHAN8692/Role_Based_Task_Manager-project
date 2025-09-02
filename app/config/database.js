import mongoose from "mongoose";

const dbConnection = async () => {
  try {
    const dbcon = await mongoose.connect(process.env.MONGODB_URL);
    if (dbcon) {
      console.log("Database connected");
    }
  } catch (error) {
    console.log("Connection error", error);
  }
};

export default dbConnection;
