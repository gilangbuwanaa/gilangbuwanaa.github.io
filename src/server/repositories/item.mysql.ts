import { prisma } from "../db/prisma";
import type { ItemRepository } from "./item";

export const mysqlItems: ItemRepository = {
  list: (ownerId, page, limit) =>
    prisma.item.findMany({ where: { ownerId }, orderBy: { createdAt: "desc" }, skip: (page - 1) * limit, take: limit }),
  create: (ownerId, name) => prisma.item.create({ data: { ownerId, name } }),
  rename: async (ownerId, id, name) =>
    (await prisma.item.updateMany({ where: { id, ownerId }, data: { name } })).count > 0,
  remove: async (ownerId, id) => (await prisma.item.deleteMany({ where: { id, ownerId } })).count > 0,
};
