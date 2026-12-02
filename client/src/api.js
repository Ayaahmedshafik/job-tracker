// All fetch calls to the Express API live here; each function returns data or throws an Error.
const BASE = "/api/applications";
const TOKEN_KEY = "job-tracker-token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request(url, options = {}) {
  const token = getToken();
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    // An expired or bad token on a data request: go back to the login page.
    if (response.status === 401 && token && !url.startsWith("/api/auth/")) {
      clearToken();
      window.location.reload();
    }
    const message = data?.details?.join(". ") || data?.error || "Something went wrong";
    throw new Error(message);
  }
  return data;
}

// ----- Auth -----
async function authRequest(path, payload) {
  const data = await request(`/api/auth/${path}`, { method: "POST", body: JSON.stringify(payload) });
  localStorage.setItem(TOKEN_KEY, data.token);
  return data.user;
}

export function register({ name, email, password }) {
  return authRequest("register", { name, email, password });
}

export function login({ email, password }) {
  return authRequest("login", { email, password });
}

export function getMe() {
  return request("/api/auth/me");
}

// ----- Applications -----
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
