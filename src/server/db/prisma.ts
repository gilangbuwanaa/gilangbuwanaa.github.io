import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";

const g = globalThis as unknown as { prisma?: PrismaClient };
const url = process.env.DATABASE_URL!.replace(/^mysql:/, "mariadb:");

export const prisma = g.prisma ?? new PrismaClient({ adapter: new PrismaMariaDb(url) });
if (process.env.NODE_ENV !== "production") g.prisma = prisma;
