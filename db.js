// db.js
const { MongoClient } = require("mongodb");

let db;
let client;

async function connectDB() {
  client = new MongoClient("mongodb://127.0.0.1:27017");
  await client.connect();
  db = client.db("shopDB");
  console.log("MongoDB connected");
}

function getDb() {
  if (!db) {
    throw new Error("Database not initialized");
  }
  return db;
}
async function closeDB() {
  if (client) {
    await client.close();
  }
}
module.exports = { connectDB, getDb, closeDB };

