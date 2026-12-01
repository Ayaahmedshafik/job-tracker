// Form used both to add a new application and to edit an existing one.
import { useState } from "react";
import { STATUSES } from "../constants.js";

function makeEmptyForm() {
  return {
    company: "",
    role: "",
    link: "",
    status: "Applied",
    appliedDate: new Date().toISOString().slice(0, 10),
    notes: "",
  };
}

// Pass onCancel to use the form in edit mode (it then won't clear itself after saving).
export default function ApplicationForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues ?? makeEmptyForm());
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      const payload = { ...values };
      if (!payload.appliedDate) delete payload.appliedDate;
      await onSubmit(payload);
      if (!onCancel) setValues(makeEmptyForm());
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Company
        <input name="company" value={values.company} onChange={handleChange} required />
      </label>
      <label>
        Role
        <input name="role" value={values.role} onChange={handleChange} required />
      </label>
      <label>
        Job link
        <input name="link" type="url" value={values.link} onChange={handleChange} />
      </label>
      <label>
        Status
        <select name="status" value={values.status} onChange={handleChange}>
          {STATUSES.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </label>
      <label>
        Date applied
        <input name="appliedDate" type="date" value={values.appliedDate} onChange={handleChange} />
      </label>
      <label>
        Notes
        <textarea name="notes" rows="3" value={values.notes} onChange={handleChange} />
      </label>
      {error && <p className="error">{error}</p>}
      <div className="actions">
        <button className="primary" type="submit" disabled={saving}>
          {saving ? "Saving…" : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
