import mongoose from "mongoose";
import { MONGO_URI } from "../config/dotenv.js";

if (!MONGO_URI) {
  throw new Error("mongo connection string is required");
}

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("connected to mongodb successfully");
  } catch (error) {
    console.error("There is some problem in MONGO_URI connection string");
    process.exit(1); // exit with failure , if it is zero, then success
  }
};
