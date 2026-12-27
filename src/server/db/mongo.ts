import mongoose from "mongoose";

const g = globalThis as unknown as { mongo?: Promise<typeof mongoose> };

export function connectMongo() {
  g.mongo ??= mongoose.connect(process.env.MONGODB_URI!).catch((e) => {
    g.mongo = undefined;
    throw e;
  });
  return g.mongo;
}
