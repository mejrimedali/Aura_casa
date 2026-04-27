import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./styles/det.css";

export default function PropertyDetails() {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [images, setImages] = useState([]);
  const [mainImage, setMainImage] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/properties/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProperty(data.property);
        setImages(data.images || []);

        if (data.images && data.images.length > 0) {
          setMainImage(`http://localhost:5000${data.images[0].image_url}`);
          setCurrentIndex(0);
        }

        setLoading(false);
      })
      .catch(() => {
        alert("Erreur chargement détail annonce");
        setLoading(false);
      });
  }, [id]);

  function nextImage() {
    if (images.length === 0) return;

    const next = (currentIndex + 1) % images.length;
    setCurrentIndex(next);
    setMainImage(`http://localhost:5000${images[next].image_url}`);
  }

  function prevImage() {
    if (images.length === 0) return;

    const prev = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(prev);
    setMainImage(`http://localhost:5000${images[prev].image_url}`);
  }

  function selectImage(index) {
    setCurrentIndex(index);
    setMainImage(`http://localhost:5000${images[index].image_url}`);
  }

  if (loading) {
    return <p className="detail-loading">Chargement...</p>;
  }

  if (!property) {
    return <p className="detail-loading">Annonce introuvable</p>;
  }

  return (
    <main className="detail-page">
      <section className="detail-container">
        <Link to="/biens" className="back-link">
          ← Retour aux biens
        </Link>

        <div className="detail-header">
          <div>
            <p className="detail-tag">{property.status_name}</p>
            <h1>{property.title}</h1>
            <span>{property.city_name || "Ville non précisée"}</span>
          </div>

          <strong className="detail-price">
            {Number(property.price).toLocaleString()} DT
          </strong>
        </div>

        <div className="detail-gallery catalog-gallery">
          <div className="main-image catalog-main">
            {mainImage ? (
              <img src={mainImage} alt={property.title} />
            ) : (
              <div className="no-detail-image">Pas d’image</div>
            )}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="gallery-arrow left"
                  onClick={prevImage}
                >
                  ‹
                </button>

                <button
                  type="button"
                  className="gallery-arrow right"
                  onClick={nextImage}
                >
                  ›
                </button>

                <div className="gallery-counter">
                  {currentIndex + 1} / {images.length}
                </div>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="catalog-thumbs">
              <button type="button" className="thumb-arrow" onClick={prevImage}>
                ‹
              </button>

              <div className="thumb-strip">
                {images.map((img, index) => (
                  <button
                    key={img.id}
                    type="button"
                    className={`thumb-item ${
                      index === currentIndex ? "active" : ""
                    }`}
                    onClick={() => selectImage(index)}
                  >
                    <img
                      src={`http://localhost:5000${img.image_url}`}
                      alt={property.title}
                    />
                  </button>
                ))}
              </div>

              <button type="button" className="thumb-arrow" onClick={nextImage}>
                ›
              </button>
            </div>
          )}
        </div>

        <div className="detail-layout">
          <section className="detail-info">
            <h2>Description</h2>
            <p>{property.description}</p>

            <h2>Caractéristiques</h2>

            <div className="features-grid">
              <div>
                <span>Type</span>
                <strong>{property.type_name}</strong>
              </div>

              <div>
                <span>Surface</span>
                <strong>{property.surface_m2 || 0} m²</strong>
              </div>

              <div>
                <span>Chambres</span>
                <strong>{property.bedrooms || 0}</strong>
              </div>

              <div>
                <span>Salles de bain</span>
                <strong>{property.bathrooms || 0}</strong>
              </div>

              <div>
                <span>Garages</span>
                <strong>{property.garages || 0}</strong>
              </div>

              <div>
                <span>Référence</span>
                <strong>{property.reference_code}</strong>
              </div>
            </div>

            <h2>Options</h2>

            <div className="options-list">
              {property.is_furnished && <span>Meublé</span>}
              {property.has_garden && <span>Jardin</span>}
              {property.has_pool && <span>Piscine</span>}
              {property.has_terrace && <span>Terrasse</span>}
              {property.has_elevator && <span>Ascenseur</span>}
              {property.is_featured && <span>Premium</span>}

              {!property.is_furnished &&
                !property.has_garden &&
                !property.has_pool &&
                !property.has_terrace &&
                !property.has_elevator &&
                !property.is_featured && <span>Aucune option</span>}
            </div>
          </section>

          <aside className="contact-box">
            <h3>Intéressé par ce bien ?</h3>
            <p>Contactez Aura Casa pour plus d’informations.</p>

            <Link to={`/biens/${property.id}/reservation`} className="contact-btn">
  Contacter / Réserver
</Link>
          </aside>
        </div>
      </section>
    </main>
  );
}