// Validation middleware: checks ids and request bodies, and returns 400 JSON errors.
import mongoose from "mongoose";
import { STATUSES } from "../models/Application.js";

function badRequest(res, details) {
  return res.status(400).json({ error: "Invalid request", details });
}

function isHttpUrl(text) {
  try {
    const url = new URL(text);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

// Returns { data, errors }. When isCreate is true, company and role are required.
function cleanBody(body, isCreate) {
  const data = {};
  const errors = [];

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { data, errors: ["Request body must be a JSON object"] };
  }

  for (const field of ["company", "role"]) {
    const value = body[field];
    if (value === undefined) {
      if (isCreate) errors.push(`${field} is required`);
    } else if (typeof value !== "string" || value.trim() === "") {
      errors.push(`${field} must be a non-empty string`);
    } else {
      data[field] = value.trim();
    }
  }

  for (const field of ["link", "notes"]) {
    const value = body[field];
    if (value === undefined) continue;
    if (typeof value !== "string") errors.push(`${field} must be a string`);
    else data[field] = value.trim();
  }
  if (data.link && !isHttpUrl(data.link)) {
    errors.push("link must be a valid http or https URL");
  }

  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) {
      errors.push(`status must be one of: ${STATUSES.join(", ")}`);
    } else {
      data.status = body.status;
    }
  }

  if (body.appliedDate !== undefined) {
    const date = new Date(body.appliedDate);
    if (Number.isNaN(date.getTime())) errors.push("appliedDate must be a valid date");
    else data.appliedDate = date;
  }

  if (!isCreate && errors.length === 0 && Object.keys(data).length === 0) {
    errors.push("Send at least one field to update");
  }

  return { data, errors };
}

export function validateCreate(req, res, next) {
  const { data, errors } = cleanBody(req.body, true);
  if (errors.length > 0) return badRequest(res, errors);
  req.cleanBody = data;
  next();
}

export function validateUpdate(req, res, next) {
  const { data, errors } = cleanBody(req.body, false);
  if (errors.length > 0) return badRequest(res, errors);
  req.cleanBody = data;
  next();
}

export function validateId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return badRequest(res, ["id is not a valid application id"]);
  }
  next();
}
