// The single page: connects the form, status filter and list to the API.
import { useEffect, useState } from "react";
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from "./api.js";
import ApplicationForm from "./components/ApplicationForm.jsx";
import StatusFilter from "./components/StatusFilter.jsx";
import ApplicationList from "./components/ApplicationList.jsx";

export default function App() {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadApplications() {
    try {
      setError("");
      setApplications(await getApplications(filter));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Reload whenever the selected filter changes.
  useEffect(() => {
    loadApplications();
  }, [filter]);

  // The form shows its own errors, so add and update let errors pass through.
  async function handleAdd(payload) {
    await createApplication(payload);
    await loadApplications();
  }

  async function handleUpdate(id, payload) {
    await updateApplication(id, payload);
    await loadApplications();
  }

  async function handleDelete(id) {
    try {
      await deleteApplication(id);
      await loadApplications();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page">
      <h1>Job tracker</h1>
      <div className="layout">
        <section className="panel">
          <h2>Add application</h2>
          <ApplicationForm submitLabel="Add application" onSubmit={handleAdd} />
        </section>
        <section>
          <StatusFilter current={filter} onChange={setFilter} />
          {error && <p className="error">{error}</p>}
          {loading ? (
            <p className="empty">Loading…</p>
          ) : (
            <ApplicationList
              applications={applications}
              filter={filter}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          )}
        </section>
      </div>
    </main>
  );
}
