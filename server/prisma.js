import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./prisma/generated/prisma/client.ts";
import { envConfig } from "./src/config/env.config.js";

const connectionString =
  envConfig.databaseUrl ||
  "postgresql://postgres:password@localhost:5432/blogs-app";
console.log("Connecting to database with connection string:", connectionString);
const pool = new Pool({ connectionString });

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

export default prisma;
