// Row of buttons that picks which status to show (or All).
import { STATUSES } from "../constants.js";

export default function StatusFilter({ current, onChange }) {
  return (
    <div className="filters">
      {["All", ...STATUSES].map((status) => (
        <button key={status} aria-pressed={current === status} onClick={() => onChange(status)}>
          {status}
        </button>
      ))}
    </div>
  );
}
