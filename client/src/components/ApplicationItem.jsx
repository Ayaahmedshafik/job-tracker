// Shows one application with Edit and Delete buttons, or the edit form while editing.
import { useState } from "react";
import ApplicationForm from "./ApplicationForm.jsx";

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString(undefined, { dateStyle: "medium", timeZone: "UTC" });
}

export default function ApplicationItem({ application, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);

  async function handleSave(payload) {
    await onUpdate(application._id, payload);
    setEditing(false);
  }

  function handleDelete() {
    if (window.confirm(`Delete ${application.company} – ${application.role}?`)) {
      onDelete(application._id);
    }
  }

  if (editing) {
    const initialValues = {
      company: application.company,
      role: application.role,
      link: application.link || "",
      status: application.status,
      appliedDate: application.appliedDate.slice(0, 10),
      notes: application.notes || "",
    };
    return (
      <li className="item">
        <ApplicationForm
          initialValues={initialValues}
          submitLabel="Save changes"
          onSubmit={handleSave}
          onCancel={() => setEditing(false)}
        />
      </li>
    );
  }

  return (
    <li className={`item ${application.status}`}>
      <h3>{application.company}</h3>
      <p className="meta">
        {application.role} — {application.status}, applied {formatDate(application.appliedDate)}
      </p>
      {application.link && (
        <a href={application.link} target="_blank" rel="noreferrer">
          View job posting
        </a>
      )}
      {application.notes && <p className="notes">{application.notes}</p>}
      <div className="actions">
        <button onClick={() => setEditing(true)}>Edit</button>
        <button className="danger" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </li>
  );
}
