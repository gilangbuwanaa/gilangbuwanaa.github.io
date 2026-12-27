export type Item = { id: string; name: string; ownerId: string; createdAt: Date };

export interface ItemRepository {
  list(ownerId: string, page: number, limit: number): Promise<Item[]>;
  create(ownerId: string, name: string): Promise<Item>;
  rename(ownerId: string, id: string, name: string): Promise<boolean>;
  remove(ownerId: string, id: string): Promise<boolean>;
}

export async function getItemRepository(): Promise<ItemRepository> {
  return process.env.DB_PROVIDER === "mongodb"
    ? (await import("./item.mongo")).mongoItems
    : (await import("./item.mysql")).mysqlItems;
}
