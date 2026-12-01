// Express routes for listing, creating, updating and deleting job applications.
import { Router } from "express";
import Application, { STATUSES } from "../models/Application.js";
import { validateCreate, validateUpdate, validateId } from "../middleware/validate.js";

const router = Router();

function notFound(res) {
  return res.status(404).json({ error: "Application not found" });
}

// GET /api/applications?status=Interview
router.get("/", async (req, res) => {
  const filter = {};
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
  const created = await Application.create(req.cleanBody);
  res.status(201).json(created);
});

// PATCH /api/applications/:id
router.patch("/:id", validateId, validateUpdate, async (req, res) => {
  const updated = await Application.findByIdAndUpdate(req.params.id, req.cleanBody, {
    new: true,
    runValidators: true,
  });
  if (!updated) return notFound(res);
  res.json(updated);
});

// DELETE /api/applications/:id
router.delete("/:id", validateId, async (req, res) => {
  const deleted = await Application.findByIdAndDelete(req.params.id);
  if (!deleted) return notFound(res);
  res.status(204).send();
});

export default router;
