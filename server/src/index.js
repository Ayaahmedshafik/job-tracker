// Server entry point: loads .env, connects to MongoDB, and starts the Express API.
import "dotenv/config";
import express from "express";
import { connectDb } from "./db.js";
import authRoutes from "./routes/auth.js";
import applicationRoutes from "./routes/applications.js";

const { PORT = 5001, MONGODB_URI, JWT_SECRET } = process.env;

if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI. Copy .env.example to .env and set it.");
  process.exit(1);
}

if (!JWT_SECRET || JWT_SECRET.length < 16) {
  console.error("Missing JWT_SECRET (at least 16 characters). Add it to server/.env.");
  process.exit(1);
}

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);

// Any other /api path is a 404.
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Last-resort error handler so errors always come back as JSON.
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid request", details: ["Body is not valid JSON"] });
  }
  if (err.name === "ValidationError") {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: "Invalid request", details });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
});

try {
  await connectDb(MONGODB_URI);
  app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
} catch (err) {
  console.error("Could not connect to MongoDB:", err.message);
  process.exit(1);
}
