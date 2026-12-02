// One form that switches between "Log in" and "Create account".
import { useState } from "react";
import { login, register } from "../api.js";

export default function AuthForm({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const isRegister = mode === "register";

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function switchMode() {
    setMode(isRegister ? "login" : "register");
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      const user = isRegister ? await register(values) : await login(values);
      onAuth(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="page auth-page">
      <h1>Job tracker</h1>
      <section className="panel auth-panel">
        <h2>{isRegister ? "Create account" : "Log in"}</h2>
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <label>
              Name
              <input name="name" value={values.name} onChange={handleChange} required />
            </label>
          )}
          <label>
            Email
            <input name="email" type="email" value={values.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              minLength={isRegister ? 8 : undefined}
              value={values.password}
              onChange={handleChange}
              required
            />
          </label>
          {error && <p className="error">{error}</p>}
          <div className="actions">
            <button className="primary" type="submit" disabled={saving}>
              {saving ? "Please wait…" : isRegister ? "Create account" : "Log in"}
            </button>
            <button type="button" onClick={switchMode}>
              {isRegister ? "I already have an account" : "Create a new account"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
