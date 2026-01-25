import mongoose from "mongoose";

/**
 * Connects the application to MongoDB
 */
export async function connectDB(uri: string | undefined) {
  if (!uri) {
    throw new Error("No URI provided");
  }

  await mongoose.connect(uri);
}
