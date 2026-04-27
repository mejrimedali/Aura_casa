import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./styles/biens.css";

export default function Terrains() {
  const [terrains, setTerrains] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/properties/terrains")
      .then((res) => res.json())
      .then((data) => setTerrains(Array.isArray(data) ? data : []))
      .catch(() => alert("Erreur chargement terrains"));
  }, []);

  return (
    <main className="biens-page">
      <section className="biens-hero">
        <p>Aura Casa</p>
        <h1>Terrains</h1>
        <span>Découvrez nos terrains disponibles</span>
      </section>

      <section className="biens-grid">
        {terrains.length === 0 ? (
          <p className="biens-empty">Aucun terrain disponible.</p>
        ) : (
          terrains.map((item) => (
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
                  <span>{item.land_surface_m2 || item.surface_m2 || 0} m²</span>
                  <span>{item.type_name}</span>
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