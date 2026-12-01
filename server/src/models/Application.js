// Mongoose model describing one job application.
import mongoose from "mongoose";

export const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  link: { type: String, trim: true },
  status: { type: String, enum: STATUSES, default: "Applied" },
  appliedDate: { type: Date, default: Date.now },
  notes: { type: String, trim: true },
});

export default mongoose.model("Application", applicationSchema);
