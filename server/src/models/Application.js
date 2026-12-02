// Mongoose model describing one job application. Each one belongs to a user.
import mongoose from "mongoose";

export const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  company: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  link: { type: String, trim: true },
  status: { type: String, enum: STATUSES, default: "Applied" },
  appliedDate: { type: Date, default: Date.now },
  notes: { type: String, trim: true },
});

export default mongoose.model("Application", applicationSchema);
