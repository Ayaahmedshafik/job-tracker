// Renders the list of applications, or a short message when there are none.
import ApplicationItem from "./ApplicationItem.jsx";

export default function ApplicationList({ applications, filter, onUpdate, onDelete }) {
  if (applications.length === 0) {
    return (
      <p className="empty">
        {filter === "All"
          ? "No applications yet. Add your first one using the form."
          : `No applications with the status ${filter}.`}
      </p>
    );
  }

  return (
    <ul className="items">
      {applications.map((application) => (
        <ApplicationItem
          key={application._id}
          application={application}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
