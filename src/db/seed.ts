import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pool } from "./pool";

async function run() {
  const sql = readFileSync(
    resolve(process.cwd(), "sql", "010_seed.sql"),
    "utf8"
  );
  await pool.query(sql);
  console.log("Seed completo ✅");
  await pool.end();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
