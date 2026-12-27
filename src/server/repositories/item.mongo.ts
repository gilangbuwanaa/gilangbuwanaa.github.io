import mongoose, { Schema, isValidObjectId } from "mongoose";
import { connectMongo } from "../db/mongo";
import type { Item, ItemRepository } from "./item";

const schema = new Schema(
  { name: { type: String, required: true }, ownerId: { type: String, required: true, index: true } },
  { timestamps: true },
);
const Model = mongoose.models.Item ?? mongoose.model("Item", schema);
type Doc = { _id: unknown; name: string; ownerId: string; createdAt: Date };
const toItem = (d: Doc): Item => ({ id: String(d._id), name: d.name, ownerId: d.ownerId, createdAt: d.createdAt });

export const mongoItems: ItemRepository = {
  async list(ownerId, page, limit) {
    await connectMongo();
    const docs = await Model.find({ ownerId })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
    return (docs as unknown as Doc[]).map(toItem);
  },
  async create(ownerId, name) {
    await connectMongo();
    return toItem(await Model.create({ ownerId, name }));
  },
  async rename(ownerId, id, name) {
    await connectMongo();
    return isValidObjectId(id) && (await Model.updateOne({ _id: id, ownerId }, { name })).matchedCount > 0;
  },
  async remove(ownerId, id) {
    await connectMongo();
    return isValidObjectId(id) && (await Model.deleteOne({ _id: id, ownerId })).deletedCount > 0;
  },
};
