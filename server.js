const express = require("express");
const { MongoClient } = require("mongodb");
const path = require("path");

const app = express();
const PORT = 5050;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Mongo config (Docker-safe)
const MONGO_URL =
  "mongodb://admin:qwerty@mongo:27017/?authSource=admin";

const client = new MongoClient(MONGO_URL, {
  maxPoolSize: 10,
});

let db;

// Safe Mongo connection with retry
async function connectDB() {
  for (let i = 0; i < 10; i++) {
    try {
      await client.connect();
      db = client.db("hijaab-db");
      console.log("✅ MongoDB connected successfully");
      return;
    } catch (err) {
      console.log(`⏳ Mongo not ready, retrying... (${i + 1}/10)`);
      await new Promise((res) => setTimeout(res, 3000));
    }
  }

  console.error("❌ Failed to connect to MongoDB");
  process.exit(1);
}

// DB safety check
function getDB() {
  if (!db) {
    throw new Error("Database not initialized yet");
  }
  return db;
}

// GET all users
app.get("/getUsers", async (req, res) => {
  try {
    const db = getDB();
    const users = await db.collection("Users").find({}).toArray();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// POST new user
app.post("/addUser", async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("Users").insertOne(req.body);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add user" });
  }
});

// Start server AFTER DB connection
async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();