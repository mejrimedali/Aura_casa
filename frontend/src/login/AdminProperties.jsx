import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./styles/adminProperties.css";

export default function AdminProperties() {
  const [properties, setProperties] = useState([]);

  function loadProperties() {
    fetch("http://localhost:5000/api/admin/properties", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
      },
    })
      .then((res) => res.json())
      .then(setProperties)
      .catch(() => alert("Erreur chargement annonces"));
  }

  useEffect(() => {
    loadProperties();
  }, []);

  async function deleteProperty(id) {
    if (!window.confirm("Supprimer cette annonce ?")) return;

    const res = await fetch(`http://localhost:5000/api/admin/properties/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
      },
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Erreur suppression");
      return;
    }

    alert("Annonce supprimée");
    loadProperties();
  }

  return (
    <main className="admin-properties-page">
      <div className="admin-properties-header">
        <Link to="/admin/dashboard">← Dashboard</Link>
        <h1>Gestion des biens</h1>
        <p>Modifier, supprimer ou changer le statut des annonces.</p>
      </div>

      <section className="admin-properties-grid">
        {properties.length === 0 ? (
          <p className="empty-admin">Aucune annonce.</p>
        ) : (
          properties.map((item) => (
            <article className="admin-property-card" key={item.id}>
              <div className="admin-property-image">
                {item.cover_image ? (
                  <img src={`http://localhost:5000${item.cover_image}`} alt={item.title} />
                ) : (
                  <div>Pas d’image</div>
                )}

                {item.is_featured && <span className="premium-badge">Premium</span>}

                {(item.status_name === "Vendu" ||
                  item.status_name === "Loué" ||
                  item.status_name === "Indisponible") && (
                  <span className="sold-badge">{item.status_name}</span>
                )}
              </div>

              <div className="admin-property-body">
                <h2>{item.title}</h2>
                <p>{item.reference_code}</p>
                <strong>{Number(item.price).toLocaleString()} DT</strong>
                <span>{item.status_name}</span>

                <div className="admin-property-actions">
                  <Link to={`/admin/properties/edit/${item.id}`} className="edit-btn">
                    Modifier
                  </Link>

                  <button onClick={() => deleteProperty(item.id)} className="delete-btn">
                    Supprimer
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}