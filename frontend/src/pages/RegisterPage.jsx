import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import "./styles/regi.css";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/register", form);

      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/");
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur création compte");
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <p className="auth-tag">Aura Casa</p>
        <h1>Créer un compte</h1>
        <p className="auth-text">Créez votre espace client Aura Casa.</p>

        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleRegister}>
          <div>
            <label>Nom complet</label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Votre nom"
            />
          </div>

          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Votre email"
            />
          </div>

          <div>
            <label>Téléphone</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+216 ..."
            />
          </div>

          <div>
            <label>Mot de passe</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Mot de passe"
            />
          </div>

          <button type="submit">Créer mon compte</button>
        </form>

        <p className="auth-bottom">
          Déjà inscrit ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </main>
  );
}