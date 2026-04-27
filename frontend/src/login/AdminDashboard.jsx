import { Link } from "react-router-dom";
import "./styles/adminDashboard.css";

export default function AdminDashboard() {
  return (
    <main className="admin-dashboard">
      <section className="dashboard-header">
        <p>Aura Casa Admin</p>
        <h1>Dashboard</h1>
        <span>Gestion des annonces, réservations et demandes clients</span>
      </section>

      <section className="dashboard-grid">
        <Link to="/add-property" className="dashboard-card">
          <h2>➕ Ajouter une annonce</h2>
          <p>Publier un nouveau bien immobilier.</p>
        </Link>
        <Link to="/admin/ajout-location" className="dashboard-card">
  <h2>🔑 Ajouter location</h2>
  <p>Publier un bien disponible à louer.</p>
</Link>

        <Link to="/biens" className="dashboard-card">
          <h2>🏠 Voir les annonces</h2>
          <p>Consulter les biens publiés sur le site.</p>
        </Link>

        <Link to="/admin/reservations" className="dashboard-card">
          <h2>📅 Réservations</h2>
          <p>Voir les demandes de visite des clients.</p>
        </Link>

        <Link to="/admin/contacts" className="dashboard-card">
          <h2>📩 Contacts achat/location</h2>
          <p>Voir les messages et demandes clients.</p>
        </Link>

        
<Link to="/admin/properties" className="dashboard-card">
  <h2>🛠️ Gérer les biens</h2>

  <p>Modifier, supprimer ou changer le statut des annonces.</p>
  </Link>
<Link to="/admin/ajout-bureau-local" className="dashboard-card">
  <h2>🏢 Ajouter bureau / local</h2>
  <p>Publier un bureau ou local commercial.</p>
</Link>
<Link to="/admin/ajout-terrain" className="dashboard-card">
  <h2>🌿 Ajouter terrain</h2>
  <p>Publier un terrain à vendre ou à louer.</p>
</Link>
<Link to="/" className="dashboard-card">
          <h2>🌐 Retour au site</h2>
          <p>Revenir à la page d’accueil.</p>
        </Link>
        <button
          className="dashboard-card logout-card"
          onClick={() => {
            localStorage.removeItem("adminToken");
            localStorage.removeItem("adminUser");
            window.location.href = "/admin/login";
          }}
        >
            
          <h2>🚪 Déconnexion</h2>
          <p>Quitter l’espace administrateur.</p>
        </button>
      </section>
    </main>
  );
}