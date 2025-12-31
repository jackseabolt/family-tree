import mongoose from "mongoose";

/**
 * Connects the application to MongoDB
 */
export async function connectDB(uri: string) {
  await mongoose.connect(uri);
}
