import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import ContactPage from "./pages/contact";
import AboutPage from "./pages/about";
import ServicesPage from "./pages/services";
import AdminLogin from "./login/admin";
import AddProperty from "./pages/ajout";
import RegisterPage from "./pages/RegisterPage";
import Biens from "./pages/Biens";
import PropertyDetails from "./pages/detallie";
import ReservationContact from "./pages/ReservationContact";
import AdminDashboard from "./login/AdminDashboard";
import AdminContacts from "./login/AdminContacts";
import AdminReservations from "./login/AdminReservations";
import FloatingButtons from "./components/FloatingButtons";
import EditProperty from "./login/EditProperty";
import AdminProperties from "./login/AdminProperties";
import Business from "./pages/bisnes";
import AddBusinessProperty from "./pages/AddBusinessProperty";
import AddTerrain from "./pages/AddTerrain";
import Terrains from "./pages/Terrains";
import "./home.css";
import Location from "./pages/Location";
import AddLocation from "./login/AddLocation";
function HomePage({ properties, setProperties }) {
  return (
    <>
      <HeroSection onSearchResults={setProperties} />

      <main className="home-page">
        <section id="properties" className="home-results">
          <div className="home-container">
            <div className="section-heading">
              <p>Aura Casa</p>
              <h2>Résultats de recherche</h2>
              <span>Découvrez une sélection de biens haut de gamme.</span>
            </div>

            {properties.length === 0 ? (
              <div className="empty-home">
                <h3>Commencez votre recherche</h3>
                <p>Utilisez le formulaire ci-dessus pour trouver votre bien idéal.</p>
                <Link to="/biens">Voir tous les biens</Link>
              </div>
            ) : (
              <div className="home-grid">
                {properties.map((property) => (
                  <article className="home-card" key={property.id}>
                    <div className="home-card-img">
                      <img
                        src={
                          property.cover_image
                            ? `http://localhost:5000${property.cover_image}`
                            : "https://via.placeholder.com/600x400?text=Aura+Casa"
                        }
                        alt={property.title}
                      />
                      {property.is_featured && <span>Premium</span>}
                    </div>

                    <div className="home-card-body">
                      <div className="home-card-top">
                        <small>{property.status_name}</small>
                        <strong>{Number(property.price).toLocaleString()} DT</strong>
                      </div>

                      <h3>{property.title}</h3>
                      <p>{property.city_name || "Ville non définie"}</p>

                      <div className="home-card-info">
                        <span>{property.type_name}</span>
                        <span>{property.surface_m2 || 0} m²</span>
                        <span>{property.bedrooms || 0} ch.</span>
                      </div>

                      <Link to={`/biens/${property.id}`}>Voir détails</Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="home-trust">
          <div>
            <strong>+250</strong>
            <span>Biens sélectionnés</span>
          </div>
          <div>
            <strong>+120</strong>
            <span>Clients satisfaits</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Accompagnement personnalisé</span>
          </div>
        </section>

        <section className="home-services-preview">
          <div className="section-heading">
            <p>Nos services</p>
            <h2>Un accompagnement immobilier complet</h2>
          </div>

          <div className="service-preview-grid">
            <Link to="/biens">Acheter un bien</Link>
            <Link to="/services">Estimation</Link>
            <Link to="/bureaux-commerces">Bureaux & commerces</Link>
            <Link to="/terrains">Terrains</Link>
          </div>
        </section>

        <section className="home-cta">
          <h2>Vous cherchez un bien d’exception ?</h2>
          <p>Notre équipe vous accompagne dans chaque étape.</p>
          <Link to="/contact">Contacter Aura Casa</Link>
        </section>
      </main>
    </>
  );
}

function App() {
  const [properties, setProperties] = useState([]);

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage properties={properties} setProperties={setProperties} />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/login" element={<AdminLogin />} />
        <Route path="/add-property" element={<AddProperty />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/biens" element={<Biens />} />
        <Route path="/biens/:id" element={<PropertyDetails />} />
        <Route path="/biens/:id/reservation" element={<ReservationContact />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/reservations" element={<AdminReservations />} />
        <Route path="/admin/contacts" element={<AdminContacts />} />
        <Route path="/admin/properties" element={<AdminProperties />} />
        <Route path="/admin/properties/edit/:id" element={<EditProperty />} />
        <Route path="/bureaux-commerces" element={<Business />} />
        <Route path="/admin/ajout-bureau-local" element={<AddBusinessProperty />} />
        <Route path="/terrains" element={<Terrains />} />
        <Route path="/admin/ajout-terrain" element={<AddTerrain />} />
        <Route path="/locations" element={<Location />} />
        <Route path="/admin/ajout-location" element={<AddLocation />} />
      </Routes>

      <FloatingButtons />
      <Footer />
    </>
  );
}

export default App;