import mongoose from "mongoose";
import { env } from "./env.config.js";

let mongoPromise: Promise<typeof mongoose> | null = null;

export function connectMongo() {
  if (!mongoPromise) {
    mongoPromise = mongoose.connect(env.MONGODB_URI);
  }

  return mongoPromise;
}

export async function disconnectMongo() {
  if (!mongoPromise) {
    return;
  }

  await mongoose.disconnect();
  mongoPromise = null;
}
