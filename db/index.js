import { Database } from "bun:sqlite";
import { readFileSync } from "fs";

const dateBaseName = process.env.DB_NAME;

const db = new Database(dateBaseName);

const schema = readFileSync("./db/schema.sql", "utf8");
db.run(schema);

export default db;
