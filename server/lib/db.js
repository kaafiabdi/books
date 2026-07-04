import mongoose from "mongoose";

export const dataBase = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("MONGO_URI is not defined. Please add it to server/.env.");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log("database connected successfully");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    console.error(err);
    process.exit(1);
  }
};