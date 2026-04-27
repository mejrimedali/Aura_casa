import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./styles/biens.css";

export default function Location() {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/properties/location")
      .then((res) => res.json())
      .then((data) => setLocations(Array.isArray(data) ? data : []))
      .catch(() => alert("Erreur chargement locations"));
  }, []);

  return (
    <main className="biens-page">
      <section className="biens-hero">
        <p>Aura Casa</p>
        <h1>Locations</h1>
        <span>Appartements, villas et locaux disponibles à louer</span>
      </section>

      <section className="biens-grid">
        {locations.length === 0 ? (
          <p className="biens-empty">Aucune location disponible.</p>
        ) : (
          locations.map((item) => (
            <article className="bien-card" key={item.id}>
              <div className="bien-image">
                {item.cover_image ? (
                  <>
                    <img
                      src={`http://localhost:5000${item.cover_image}`}
                      alt={item.title}
                    />
                    {item.is_featured && <span className="badge">Premium</span>}
                  </>
                ) : (
                  <div className="no-image">Pas d’image</div>
                )}
              </div>

              <div className="bien-content">
                <div className="bien-top">
                  <span>{item.status_name}</span>
                  <strong>{Number(item.price).toLocaleString()} DT</strong>
                </div>

                <h2>{item.title}</h2>
                <p className="bien-location">{item.city_name || "Ville non précisée"}</p>

                <div className="bien-info">
                  <span>{item.type_name}</span>
                  <span>{item.surface_m2 || 0} m²</span>
                  <span>{item.bedrooms || 0} ch.</span>
                </div>

                <p className="bien-desc">{item.description?.slice(0, 110)}...</p>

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