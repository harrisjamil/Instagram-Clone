import { execSync } from "node:child_process";
import pg from "pg";
import "dotenv/config";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("DATABASE_URL is not set in .env");
  process.exit(1);
}

const parsed = new URL(databaseUrl);
const dbName = parsed.pathname.replace(/^\//, "").split("?")[0];

if (!dbName) {
  console.error("DATABASE_URL must include a database name.");
  process.exit(1);
}

parsed.pathname = "/postgres";

const adminClient = new pg.Client({ connectionString: parsed.toString() });

try {
  await adminClient.connect();

  const exists = await adminClient.query(
    "SELECT 1 FROM pg_database WHERE datname = $1",
    [dbName],
  );

  if (exists.rowCount === 0) {
    await adminClient.query(`CREATE DATABASE "${dbName}"`);
    console.log(`Created database "${dbName}".`);
  } else {
    console.log(`Database "${dbName}" already exists.`);
  }
} catch (error) {
  console.error("Failed to create database.");
  console.error(error.message);
  process.exit(1);
} finally {
  await adminClient.end();
}

console.log("Running Prisma migrations...");
execSync("npx prisma migrate deploy", { stdio: "inherit" });
execSync("npx prisma generate", { stdio: "inherit" });
