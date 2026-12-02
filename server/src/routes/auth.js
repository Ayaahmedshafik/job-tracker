// Routes for registering, logging in, and checking who is logged in.
import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

function badRequest(res, details) {
  return res.status(400).json({ error: "Invalid request", details });
}

function makeToken(user) {
  return jwt.sign({ userId: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email };
}

function isEmail(text) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
}

// POST /api/auth/register  { name, email, password }
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body ?? {};
  const errors = [];
  if (typeof name !== "string" || name.trim() === "") errors.push("name is required");
  if (typeof email !== "string" || !isEmail(email.trim())) errors.push("email must be a valid email");
  if (typeof password !== "string" || password.length < 8) {
    errors.push("password must be at least 8 characters");
  }
  if (errors.length > 0) return badRequest(res, errors);

  const cleanEmail = email.trim().toLowerCase();
  const existing = await User.findOne({ email: cleanEmail });
  if (existing) return badRequest(res, ["This email is already registered"]);

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name: name.trim(), email: cleanEmail, passwordHash });
  res.status(201).json({ token: makeToken(user), user: publicUser(user) });
});

// POST /api/auth/login  { email, password }
router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    return badRequest(res, ["email and password are required"]);
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  // Same message for both cases so nobody can guess which emails exist.
  if (!ok) return res.status(401).json({ error: "Wrong email or password" });
  res.json({ token: makeToken(user), user: publicUser(user) });
});

// GET /api/auth/me  (needs a token)
router.get("/me", requireAuth, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(401).json({ error: "Please log in again" });
  res.json(publicUser(user));
});

export default router;
