// optional helper to run seed queries from Node (not required)
const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function runFile(sql) {
  try {
    await pool.query(sql);
    console.log("Executed");
  } catch (err) {
    console.error(err);
  } finally {
    await pool.end();
  }
}

module.exports = { runFile };