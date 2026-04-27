import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    telephone: "",
    sujet: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback("");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Erreur lors de l'envoi du message");
      }

      setFeedback("Votre message a été envoyé avec succès.");
      setForm({
        nom: "",
        email: "",
        telephone: "",
        sujet: "",
        message: "",
      });
    } catch (error) {
      setFeedback(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.overlay} />
        <div style={styles.heroContent}>
          <p style={styles.topText}>Aura Casa · Luxury Real Estate</p>
          <h1 style={styles.title}>Contactez-nous</h1>
          <p style={styles.description}>
            Notre équipe vous accompagne pour l’achat, la vente et la location
            de biens d’exception.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.infoCard}>
            <h2 style={styles.cardTitle}>Informations</h2>
            <p style={styles.infoText}>
              Nous sommes à votre disposition pour répondre à toutes vos
              questions et vous conseiller dans vos projets immobiliers.
            </p>

            <div style={styles.infoBlock}>
              <h3 style={styles.infoHeading}>Adresse</h3>
              <p style={styles.infoText}>sousse, Tunisie</p>
            </div>

            <div style={styles.infoBlock}>
              <h3 style={styles.infoHeading}>Téléphone</h3>
              <p style={styles.infoText}>+216 93 166 160</p>
            </div>

            <div style={styles.infoBlock}>
              <h3 style={styles.infoHeading}>Email</h3>
              <p style={styles.infoText}>auraacasaa@gmail.com</p>
            </div>

            <div style={styles.infoBlock}>
              <h3 style={styles.infoHeading}>Horaires</h3>
              <p style={styles.infoText}>Lundi - Vendredi : 9h00 - 18h00</p>
            </div>
          </div>

          <div style={styles.formCard}>
            <h2 style={styles.cardTitle}>Envoyer un message</h2>

            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.grid}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Nom complet</label>
                  <input
                    type="text"
                    name="nom"
                    value={form.nom}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    required
                    style={styles.input}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Votre email"
                    required
                    style={styles.input}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Téléphone</label>
                  <input
                    type="text"
                    name="telephone"
                    value={form.telephone}
                    onChange={handleChange}
                    placeholder="Votre numéro"
                    style={styles.input}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Sujet</label>
                  <input
                    type="text"
                    name="sujet"
                    value={form.sujet}
                    onChange={handleChange}
                    placeholder="Sujet"
                    required
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Écrivez votre message..."
                  required
                  rows={6}
                  style={styles.textarea}
                />
              </div>

              <button type="submit" disabled={loading} style={styles.button}>
                {loading ? "Envoi..." : "Envoyer le message"}
              </button>

              {feedback && <p style={styles.feedback}>{feedback}</p>}
            </form>
          </div>
        </div>
      </section>

      <section style={styles.mapSection}>
        <div style={styles.mapBox}>
          <h2 style={styles.cardTitle}>Notre emplacement</h2>
          <div style={styles.realMap}>
  <iframe
    
    title="Aura Casa Location"
    src="https://www.google.com/maps?q=Khzema+Sousse+Tunisia&z=15&output=embed"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#070707",
    color: "#fff",
    minHeight: "100vh",
    fontFamily: "Georgia, serif",
  },
  hero: {
    position: "relative",
    minHeight: "45vh",
    background:
      "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600&auto=format&fit=crop') center/cover no-repeat",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "40px 20px",
  },
  overlay: {
    position: "absolute",
    inset: 0,
  },
  heroContent: {
    position: "relative",
    zIndex: 2,
    maxWidth: "760px",
  },
  topText: {
    color: "#d4af37",
    letterSpacing: "2px",
    textTransform: "uppercase",
    marginBottom: "14px",
    fontSize: "0.9rem",
  },
  title: {
    fontSize: "3rem",
    margin: 0,
    color: "#fff",
  },
  description: {
    marginTop: "18px",
    color: "#d8d8d8",
    lineHeight: 1.8,
    fontSize: "1.05rem",
  },
  section: {
    padding: "80px 20px 40px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1fr 1.4fr",
    gap: "30px",
  },
  infoCard: {
    background: "#0f0f0f",
    border: "1px solid rgba(212,175,55,0.28)",
    borderRadius: "22px",
    padding: "32px",
  },
  formCard: {
    background: "#0f0f0f",
    border: "1px solid rgba(212,175,55,0.28)",
    borderRadius: "22px",
    padding: "32px",
  },
  cardTitle: {
    marginTop: 0,
    marginBottom: "22px",
    color: "#d4af37",
    fontSize: "1.8rem",
  },
  infoBlock: {
    marginBottom: "24px",
  },
  infoHeading: {
    marginBottom: "8px",
    color: "#fff",
    fontSize: "1.05rem",
  },
  infoText: {
    color: "#c9c9c9",
    lineHeight: 1.8,
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    color: "#d4af37",
    fontSize: "0.95rem",
  },
  input: {
    height: "52px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "#121212",
    color: "#fff",
    padding: "0 16px",
    fontSize: "1rem",
    outline: "none",
  },
  textarea: {
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "#121212",
    color: "#fff",
    padding: "16px",
    fontSize: "1rem",
    outline: "none",
    resize: "vertical",
  },
  button: {
    height: "54px",
    border: "none",
    borderRadius: "14px",
    background: "linear-gradient(90deg, #b8860b, #f3d36b)",
    color: "#111",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
  },
  feedback: {
    color: "#f3d36b",
    textAlign: "center",
    marginTop: "10px",
  },
  mapSection: {
    padding: "20px 20px 80px",
  },
  mapBox: {
    maxWidth: "1200px",
    margin: "0 auto",
    background: "#0f0f0f",
    border: "1px solid rgba(212,175,55,0.28)",
    borderRadius: "22px",
    padding: "32px",
  },
  realMap: {
  width: "100%",
  height: "420px",
  borderRadius: "18px",
  overflow: "hidden",
  border: "1px solid rgba(212,175,55,0.18)",
},
  mapText: {
    color: "#d4af37",
    fontSize: "1.1rem",
  },
};