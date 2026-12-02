// Decides what to show: the login/register page, or the tracker when logged in.
import { useEffect, useState } from "react";
import { getMe, getToken, clearToken } from "./api.js";
import AuthForm from "./components/AuthForm.jsx";
import Tracker from "./Tracker.jsx";

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(Boolean(getToken()));

  // If a token is saved from last time, ask the server who it belongs to.
  useEffect(() => {
    if (!getToken()) return;
    getMe()
      .then(setUser)
      .catch(() => clearToken())
      .finally(() => setChecking(false));
  }, []);

  function handleLogout() {
    clearToken();
    setUser(null);
  }

  if (checking) return <main className="page"><p className="empty">Loading…</p></main>;
  if (!user) return <AuthForm onAuth={setUser} />;
  return <Tracker user={user} onLogout={handleLogout} />;
}
