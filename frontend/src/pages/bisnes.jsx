import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./styles/biens.css";

export default function Business() {
  const [properties, setProperties] = useState([]);

 useEffect(() => {
  fetch("http://localhost:5000/api/properties/business")
    .then(async (res) => {
      const data = await res.json();

      if (!res.ok) {
        console.error("Erreur API business:", data);
        setProperties([]);
        return;
      }

      setProperties(Array.isArray(data) ? data : []);
    })
    .catch((err) => {
      console.error(err);
      setProperties([]);
      alert("Erreur chargement bureaux & commerces");
    });
}, []);
  return (
    <main className="biens-page">
      <section className="biens-hero">
        <p>Aura Casa</p>
        <h1>Bureaux & Commerces</h1>
        <span>Découvrez nos locaux professionnels</span>
      </section>

      <section className="biens-grid">
        {properties.length === 0 ? (
          <p className="biens-empty">Aucun bien disponible.</p>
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
                      <span className="sold-badge">
                        {item.status_name}
                      </span>
                    )}
                  </>
                ) : (
                  <div className="no-image">Pas d’image</div>
                )}
              </div>

              <div className="bien-content">
                <h2>{item.title}</h2>
                <p>{item.city_name}</p>
                <strong>
                  {Number(item.price).toLocaleString()} DT
                </strong>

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