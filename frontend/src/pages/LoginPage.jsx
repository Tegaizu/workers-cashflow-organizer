import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { loginUser } from "../services/authService";

export default function LoginPage() {
  const { login } = useAppContext();

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const user = loginUser(form.username, form.password);

    if (!user) {
      setError("Invalid username or password.");
      return;
    }

    login(user);

    setForm({
      username: "",
      password: ""
    });
  }

  return (
    <div className="page-card login-card">
      <h2>Receptionist Login</h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        {error && <div className="error-box">{error}</div>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}