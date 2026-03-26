const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

// MongoDB
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

let db;

async function connectDB() {
  await client.connect();
  db = client.db("notesApp");
  console.log("✅ MongoDB Connected");
}
connectDB();

// emit notes
async function sendNotes() {
  const notes = await db.collection("notes").find().toArray();
  io.emit("notesUpdated", notes);
}

// Routes
app.get("/notes", async (req, res) => {
  const notes = await db.collection("notes").find().toArray();
  res.json(notes);
});

app.post("/notes", async (req, res) => {
  const { title, content } = req.body;
  await db.collection("notes").insertOne({ title, content });
  await sendNotes();
  res.send("Added");
});

app.delete("/notes/:id", async (req, res) => {
  await db.collection("notes").deleteOne({
    _id: new ObjectId(req.params.id),
  });
  await sendNotes();
  res.send("Deleted");
});

app.put("/notes/:id", async (req, res) => {
  const { title, content } = req.body;
  await db.collection("notes").updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: { title, content } }
  );
  await sendNotes();
  res.send("Updated");
});

// socket
io.on("connection", () => {
  console.log("⚡ Connected");
});

// start server
server.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000");
});