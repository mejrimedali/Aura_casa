import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import "./styles/biens.css";

export default function Biens() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("http://localhost:5000/api/properties")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data);
        setLoading(false);
      })
      .catch(() => {
        alert("Erreur chargement annonces");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="biens-loading">Chargement des biens...</p>;
  }

  return (
    
    <main className="biens-page">
    <HeroSection onSearchResults={setProperties} />
      <section className="biens-hero">
        <p>Aura Casa</p>
        <h1>Nos biens immobiliers</h1>
        <span>Découvrez les annonces publiées</span>
      </section>

      <section className="biens-grid">
        {properties.length === 0 ? (
          <p className="biens-empty">Aucune annonce disponible.</p>
        ) : (
          properties.map((item) => (
            <article className="bien-card" key={item.id}>
              <div className="bien-image">
  {item.cover_image ? (
    <>
      <img
        src={`http://localhost:5000${item.cover_image}`}
        alt={item.title}
      />

      {(item.status_name === "Vendu" ||
        item.status_name === "Loué" ||
        item.status_name === "Indisponible") && (
        <span className="sold-badge">{item.status_name}</span>
      )}
    </>
  ) : (
    <div className="no-image">Pas d’image</div>
  )}

                {item.is_featured && <span className="badge">Premium</span>}
              </div>

              <div className="bien-content">
                <div className="bien-top">
                  <span>{item.status_name}</span>
                  <strong>{Number(item.price).toLocaleString()} DT</strong>
                </div>

                <h2>{item.title}</h2>

                <p className="bien-location">
                  {item.city_name || "Ville non précisée"}
                </p>

                <div className="bien-info">
                  <span>{item.surface_m2 || 0} m²</span>
                  <span>{item.bedrooms || 0} ch.</span>
                  <span>{item.bathrooms || 0} sdb</span>
                </div>

                <p className="bien-desc">
                  {item.description?.slice(0, 110)}...
                </p>

                <Link to={`/biens/${item.id}`} className="details-btn">
  Voir détails
</Link>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}