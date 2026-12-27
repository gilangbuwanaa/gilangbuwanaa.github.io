import { betterAuth, type BetterAuthOptions } from "better-auth";
import { nextCookies } from "better-auth/next-js";

async function database(): Promise<BetterAuthOptions["database"]> {
  if (process.env.DB_PROVIDER === "mongodb") {
    const { mongodbAdapter } = await import("better-auth/adapters/mongodb");
    const { connectMongo } = await import("./db/mongo");
    return mongodbAdapter((await connectMongo()).connection.db as never);
  }
  const { prismaAdapter } = await import("better-auth/adapters/prisma");
  const { prisma } = await import("./db/prisma");
  return prismaAdapter(prisma, { provider: "mysql" });
}

function social() {
  const e = process.env;
  return {
    ...(e.GOOGLE_CLIENT_ID && { google: { clientId: e.GOOGLE_CLIENT_ID, clientSecret: e.GOOGLE_CLIENT_SECRET! } }),
    ...(e.GITHUB_CLIENT_ID && { github: { clientId: e.GITHUB_CLIENT_ID, clientSecret: e.GITHUB_CLIENT_SECRET! } }),
  };
}

async function create() {
  return betterAuth({
    database: await database(),
    emailAndPassword: { enabled: true },
    socialProviders: social(),
    user: { additionalFields: { role: { type: "string", defaultValue: "user", input: false } } },
    plugins: [nextCookies()],
  });
}

let instance: ReturnType<typeof create> | undefined;
export const getAuth = () => (instance ??= create());
