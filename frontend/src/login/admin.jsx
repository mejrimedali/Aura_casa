import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/admin.css";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Erreur connexion admin");
        return;
      }

      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("adminUser", JSON.stringify(data.user));

      navigate("/admin/dashboard");
    } catch (err) {
      console.error("ADMIN LOGIN ERROR:", err);
      setError("Erreur serveur");
    }
  }

  return (
    <section className="admin-page">
      <form onSubmit={handleLogin} className="admin-box">
        <h1 className="text-4xl font-serif mb-2">Aura Casa</h1>
        <p className="text-yellow-500 tracking-widest mb-8">ADMIN CONNEXION</p>

        {error && <p className="mb-4 text-red-400">{error}</p>}

        <input
          className="admin-input"
          placeholder="Email admin"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="admin-input"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="admin-btn" type="submit">
          Connexion
        </button>
      </form>
    </section>
  );
}