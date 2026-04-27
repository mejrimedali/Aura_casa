import React from "react";
import { Link } from "react-router-dom";

export default function ServicesPage() {
  const services = [
    {
      title: "Vente de biens",
      text: "Nous vous accompagnons dans la vente de votre bien avec une stratégie de mise en valeur, une diffusion ciblée et un suivi personnalisé.",
    },
    {
      title: "Achat immobilier",
      text: "Nous trouvons pour vous des propriétés adaptées à vos besoins, votre budget et votre style de vie.",
    },
    {
      title: "Location premium",
      text: "Découvrez une sélection de biens haut de gamme à louer dans les meilleurs emplacements.",
    },
    {
      title: "Estimation de bien",
      text: "Obtenez une estimation précise et réaliste de votre bien grâce à notre expertise du marché.",
    },
    {
      title: "Conseil en investissement",
      text: "Nous vous aidons à identifier les meilleures opportunités pour investir dans l’immobilier avec sécurité et rentabilité.",
    },
    {
      title: "Accompagnement sur mesure",
      text: "De la première visite jusqu’à la signature, notre équipe vous guide à chaque étape.",
    },
  ];

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.overlay} />
        <div style={styles.heroContent}>
          <p style={styles.topText}>Aura Casa · Luxury Real Estate</p>
          <h1 style={styles.title}>Nos services</h1>
          <p style={styles.description}>
            Une expertise complète pour vous accompagner dans tous vos projets
            immobiliers avec élégance, efficacité et confiance.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.introBox}>
            <span style={styles.sectionLabel}>Ce que nous proposons</span>
            <h2 style={styles.heading}>
              Des services immobiliers pensés pour une clientèle exigeante
            </h2>
            <p style={styles.text}>
              Aura Casa propose un accompagnement haut de gamme dans la vente,
              l’achat, la location et l’investissement immobilier. Notre mission
              est de simplifier votre parcours tout en vous offrant un service
              premium.
            </p>
          </div>

          <div style={styles.grid}>
            {services.map((service, index) => (
              <div key={index} style={styles.card}>
                <div style={styles.iconBox}>{index + 1}</div>
                <h3 style={styles.cardTitle}>{service.title}</h3>
                <p style={styles.cardText}>{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.highlightSection}>
        <div style={styles.highlightContainer}>
          <div style={styles.highlightImageBox}>
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop"
              alt="Luxury interior"
              style={styles.highlightImage}
            />
          </div>

          <div style={styles.highlightContent}>
            <span style={styles.sectionLabel}>Pourquoi nous choisir</span>
            <h2 style={styles.heading}>Une expérience immobilière premium</h2>
            <p style={styles.text}>
              Nous combinons connaissance du marché, sens du détail et
              accompagnement personnalisé pour garantir une expérience fluide,
              rassurante et performante.
            </p>

            <div style={styles.features}>
              <div style={styles.featureItem}>✔ Expertise locale</div>
              <div style={styles.featureItem}>✔ Sélection qualitative</div>
              <div style={styles.featureItem}>✔ Suivi personnalisé</div>
              <div style={styles.featureItem}>✔ Service discret et premium</div>
            </div>
          </div>
        </div>
      </section>

      <section style={styles.ctaSection}>
        <div style={styles.ctaBox}>
          <h2 style={styles.ctaTitle}>Parlons de votre projet</h2>
          <p style={styles.ctaText}>
            Que vous souhaitiez vendre, acheter ou investir, notre équipe est
            prête à vous accompagner.
          </p>
          <Link to="/contact" style={styles.ctaButton}>
            Nous contacter
          </Link>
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
      "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.82)), url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop') center/cover no-repeat",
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
  },
  introBox: {
    textAlign: "center",
    maxWidth: "850px",
    margin: "0 auto 50px",
  },
  sectionLabel: {
    color: "#d4af37",
    textTransform: "uppercase",
    letterSpacing: "2px",
    fontSize: "0.9rem",
  },
  heading: {
    fontSize: "2.2rem",
    marginTop: "14px",
    marginBottom: "20px",
    lineHeight: 1.3,
  },
  text: {
    color: "#cfcfcf",
    lineHeight: 1.9,
    fontSize: "1rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
  },
  card: {
    background: "#0f0f0f",
    border: "1px solid rgba(212,175,55,0.22)",
    borderRadius: "22px",
    padding: "28px",
    transition: "0.3s ease",
  },
  iconBox: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    background: "linear-gradient(90deg, #b8860b, #f3d36b)",
    color: "#111",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    marginBottom: "18px",
  },
  cardTitle: {
    color: "#fff",
    fontSize: "1.3rem",
    marginBottom: "12px",
  },
  cardText: {
    color: "#cfcfcf",
    lineHeight: 1.8,
    margin: 0,
  },
  highlightSection: {
    padding: "20px 20px 80px",
  },
  highlightContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "40px",
    alignItems: "center",
  },
  highlightImageBox: {
    borderRadius: "24px",
    overflow: "hidden",
    border: "1px solid rgba(212,175,55,0.22)",
  },
  highlightImage: {
    width: "100%",
    height: "100%",
    display: "block",
    objectFit: "cover",
  },
  highlightContent: {},
  features: {
    marginTop: "24px",
    display: "grid",
    gap: "12px",
  },
  featureItem: {
    color: "#e5e5e5",
    fontSize: "1rem",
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