import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",

  dialect: "postgresql",

  dbCredentials: {
    url: "postgresql://neondb_owner:npg_P9vuxKlArHk0@ep-aged-sunset-ahg67tgr-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  },
});
