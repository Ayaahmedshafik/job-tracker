// Connects Mongoose to the MongoDB database using the URI from .env.
import mongoose from "mongoose";

export async function connectDb(uri) {
  await mongoose.connect(uri);
  console.log("Connected to MongoDB");
}
