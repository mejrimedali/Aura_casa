import React from "react";

export default function AboutPage() {
  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.overlay} />
        <div style={styles.heroContent}>
          <p style={styles.topText}>Aura Casa · Luxury Real Estate</p>
          <h1 style={styles.title}>À propos de nous</h1>
          <p style={styles.description}>
            Aura Casa est une agence immobilière spécialisée dans les biens
            d’exception, offrant un accompagnement sur mesure pour l’achat,
            la vente et l’investissement.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.left}>
            <span style={styles.sectionLabel}>Notre histoire</span>
            <h2 style={styles.heading}>L’excellence immobilière au service de vos ambitions</h2>
            <p style={styles.text}>
              Chez Aura Casa, nous croyons que l’immobilier est bien plus qu’une
              transaction. C’est un projet de vie, un investissement stratégique
              et une expérience qui doit être accompagnée avec rigueur,
              transparence et élégance.
            </p>
            <p style={styles.text}>
              Notre équipe met son expertise au service de clients exigeants à la
              recherche de propriétés haut de gamme, de résidences de prestige
              et d’opportunités immobilières à forte valeur.
            </p>
          </div>

          <div style={styles.right}>
            <div style={styles.imageCard}>
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1400&auto=format&fit=crop"
                alt="Luxury property"
                style={styles.image}
              />
            </div>
          </div>
        </div>
      </section>

      <section style={styles.valuesSection}>
        <div style={styles.valuesContainer}>
          <div style={styles.valueCard}>
            <h3 style={styles.valueTitle}>Excellence</h3>
            <p style={styles.valueText}>
              Un service premium et une sélection de biens de qualité.
            </p>
          </div>

          <div style={styles.valueCard}>
            <h3 style={styles.valueTitle}>Confiance</h3>
            <p style={styles.valueText}>
              Une relation claire, transparente et durable avec nos clients.
            </p>
          </div>

          <div style={styles.valueCard}>
            <h3 style={styles.valueTitle}>Accompagnement</h3>
            <p style={styles.valueText}>
              Un suivi personnalisé à chaque étape de votre projet immobilier.
            </p>
          </div>
        </div>
      </section>

      <section style={styles.statsSection}>
        <div style={styles.statsContainer}>
          <div style={styles.statBox}>
            <h2 style={styles.statNumber}>120+</h2>
            <p style={styles.statText}>Biens premium</p>
          </div>

          <div style={styles.statBox}>
            <h2 style={styles.statNumber}>50+</h2>
            <p style={styles.statText}>Clients satisfaits</p>
          </div>

          <div style={styles.statBox}>
            <h2 style={styles.statNumber}>10+</h2>
            <p style={styles.statText}>Partenaires de confiance</p>
          </div>
        </div>
      </section>

      <section style={styles.ctaSection}>
        <div style={styles.ctaBox}>
          <h2 style={styles.ctaTitle}>Confiez-nous votre projet immobilier</h2>
          <p style={styles.ctaText}>
            Notre équipe est à votre écoute pour vous accompagner dans la vente,
            l’achat ou la valorisation de votre bien.
          </p>
          <a href="/contact" style={styles.ctaButton}>
            Nous contacter
          </a>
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
    minHeight: "50vh",
    background:
      "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.82)), url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop') center/cover no-repeat",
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
    maxWidth: "800px",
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
    padding: "90px 20px 60px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.1fr 1fr",
    gap: "40px",
    alignItems: "center",
  },
  left: {},
  right: {},
  sectionLabel: {
    color: "#d4af37",
    textTransform: "uppercase",
    letterSpacing: "2px",
    fontSize: "0.9rem",
  },
  heading: {
    fontSize: "2.3rem",
    marginTop: "14px",
    marginBottom: "20px",
    lineHeight: 1.3,
  },
  text: {
    color: "#cfcfcf",
    lineHeight: 1.9,
    fontSize: "1rem",
    marginBottom: "16px",
  },
  imageCard: {
    borderRadius: "24px",
    overflow: "hidden",
    border: "1px solid rgba(212,175,55,0.22)",
    boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
  },
  image: {
    width: "100%",
    height: "100%",
    display: "block",
    objectFit: "cover",
  },
  valuesSection: {
    padding: "20px 20px 70px",
  },
  valuesContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "22px",
  },
  valueCard: {
    background: "#0f0f0f",
    border: "1px solid rgba(212,175,55,0.22)",
    borderRadius: "20px",
    padding: "28px",
  },
  valueTitle: {
    color: "#d4af37",
    marginBottom: "12px",
    fontSize: "1.3rem",
  },
  valueText: {
    color: "#cfcfcf",
    lineHeight: 1.8,
    margin: 0,
  },
  statsSection: {
    padding: "10px 20px 80px",
  },
  statsContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },
  statBox: {
    background: "linear-gradient(180deg, #101010, #0a0a0a)",
    border: "1px solid rgba(212,175,55,0.22)",
    borderRadius: "20px",
    padding: "32px",
    textAlign: "center",
  },
  statNumber: {
    color: "#d4af37",
    fontSize: "2.4rem",
    margin: "0 0 10px",
  },
  statText: {
    color: "#d8d8d8",
    margin: 0,
  },
  ctaSection: {
    padding: "0 20px 90px",
  },
  ctaBox: {
    maxWidth: "1200px",
    margin: "0 auto",
    background: "#0f0f0f",
    border: "1px solid rgba(212,175,55,0.28)",
    borderRadius: "24px",
    padding: "50px 30px",
    textAlign: "center",
  },
  ctaTitle: {
    fontSize: "2rem",
    marginBottom: "14px",
  },
  ctaText: {
    color: "#cfcfcf",
    maxWidth: "700px",
    margin: "0 auto 24px",
    lineHeight: 1.8,
  },
  ctaButton: {
    display: "inline-block",
    padding: "14px 30px",
    borderRadius: "14px",
    background: "linear-gradient(90deg, #b8860b, #f3d36b)",
    color: "#111",
    textDecoration: "none",
    fontWeight: "bold",
  },
};