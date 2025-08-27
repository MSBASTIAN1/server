import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { pool } from "./pool";

async function run() {
  const dir = resolve(process.cwd(), "sql");
  const files = readdirSync(dir)
    .filter((f) => /^\d+_.*\.sql$/.test(f))
    .sort();
  for (const f of files) {
    const sql = readFileSync(resolve(dir, f), "utf8");
    console.log("> running", f);
    await pool.query(sql);
  }
  console.log("Migrations complete ✅");
  await pool.end();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
