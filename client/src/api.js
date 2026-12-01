// All fetch calls to the Express API live here; each function returns data or throws an Error.
const BASE = "/api/applications";

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message = data?.details?.join(". ") || data?.error || "Something went wrong";
    throw new Error(message);
  }
  return data;
}

// status can be "All" or one of the statuses.
export function getApplications(status = "All") {
  const query = status === "All" ? "" : `?status=${encodeURIComponent(status)}`;
  return request(`${BASE}${query}`);
}

export function createApplication(payload) {
  return request(BASE, { method: "POST", body: JSON.stringify(payload) });
}

export function updateApplication(id, payload) {
  return request(`${BASE}/${id}`, { method: "PATCH", body: JSON.stringify(payload) });
}

export function deleteApplication(id) {
  return request(`${BASE}/${id}`, { method: "DELETE" });
}
