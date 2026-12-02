// Express routes for listing, creating, updating and deleting job applications.
import { Router } from "express";
import Application, { STATUSES } from "../models/Application.js";
import { requireAuth } from "../middleware/auth.js";
import { validateCreate, validateUpdate, validateId } from "../middleware/validate.js";

const router = Router();

// Every route below needs a logged-in user and only touches that user's own applications.
router.use(requireAuth);

function notFound(res) {
  return res.status(404).json({ error: "Application not found" });
}

// GET /api/applications?status=Interview
router.get("/", async (req, res) => {
  const filter = { user: req.userId };
  if (req.query.status !== undefined) {
    if (!STATUSES.includes(req.query.status)) {
      return res.status(400).json({
        error: "Invalid request",
        details: [`status must be one of: ${STATUSES.join(", ")}`],
      });
    }
    filter.status = req.query.status;
  }
  const applications = await Application.find(filter).sort({ appliedDate: -1, _id: -1 });
  res.json(applications);
});

// POST /api/applications
router.post("/", validateCreate, async (req, res) => {
  const created = await Application.create({ ...req.cleanBody, user: req.userId });
  res.status(201).json(created);
});

// PATCH /api/applications/:id
router.patch("/:id", validateId, validateUpdate, async (req, res) => {
  const updated = await Application.findOneAndUpdate({ _id: req.params.id, user: req.userId }, req.cleanBody, {
    new: true,
    runValidators: true,
  });
  if (!updated) return notFound(res);
  res.json(updated);
});

// DELETE /api/applications/:id
router.delete("/:id", validateId, async (req, res) => {
  const deleted = await Application.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!deleted) return notFound(res);
  res.status(204).send();
});

export default router;
