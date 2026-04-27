import { useEffect, useState } from "react";
import api from "../services/api";
import "./styles/HeroSection.css";
import { Link } from "react-router-dom";
export default function HeroSection({ onSearchResults }) {
  const [filters, setFilters] = useState({
    statusId: "",
    typeId: "",
    reference: "",
    cityId: "",
    bedrooms: "",
    surfaceMin: "",
    priceMin: "",
    priceMax: "",
    garden: false,
    pool: false,
    furnished: false,
  });

  const [options, setOptions] = useState({
    statuses: [],
    types: [],
    cities: [],
  });

  const [loading, setLoading] = useState(false);

 useEffect(() => {
  const fetchFilters = async () => {
    try {
      const res = await api.get("/meta");

      setOptions({
        statuses: res.data.statuses || [],
        types: res.data.types || [],
        cities: res.data.cities || [],
      });
    } catch (error) {
      console.error("Erreur chargement filtres:", error);
    }
  };


    fetchFilters();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSearch = async () => {
  try {
    setLoading(true);

    const params = {
      statusId: filters.statusId || undefined,
      typeId: filters.typeId || undefined,
      cityId: filters.cityId || undefined,
      bedrooms: filters.bedrooms || undefined,
      surfaceMin: filters.surfaceMin || undefined,
      priceMin: filters.priceMin || undefined,
      priceMax: filters.priceMax || undefined,
      garden: filters.garden ? "true" : undefined,
      pool: filters.pool ? "true" : undefined,
      furnished: filters.furnished ? "true" : undefined,
    };

    const res = await api.get("/properties/search", { params });

    console.log("SEARCH RESULTS:", res.data);

    if (onSearchResults) {
      onSearchResults(Array.isArray(res.data) ? res.data : []);
    }

    document.getElementById("properties")?.scrollIntoView({
      behavior: "smooth",
    });
  } catch (error) {
    console.error("Erreur recherche:", error);
    alert("Erreur recherche");
  } finally {
    setLoading(false);
  }
};


  return (
    <section className="hero">
      <div className="hero__overlay"></div>

      <div className="hero__content">
        <p className="hero__tag">Immobilier de luxe en Tunisie</p>

        <h1 className="hero__title">
          Trouvez votre bien <span>d’exception</span> avec Aura Casa
        </h1>

        <p className="hero__text">
          Découvrez des villas, appartements et résidences haut de gamme à
          vendre et à louer dans les plus belles régions de Tunisie.
        </p>

        <div className="hero__actions">
  <Link to="/biens" className="hero__btn hero__btn--gold">
    Explorer les biens
  </Link>

  <Link to="/locations" className="hero__btn hero__btn--outline">
      Voir les locations

  </Link>

  <Link to="/contact" className="hero__btn hero__btn--outline">
    Nous contacter
  </Link>
</div>

        <div className="hero__search hero__search--advanced">
          <div className="hero__field">
            <label>Statut</label>
            <select name="statusId" value={filters.statusId} onChange={handleChange}>
              <option value="">Tous les statuts</option>
              {options.statuses.map((status) => (
                <option key={status.id} value={status.id}>
                  {status.name}
                </option>
              ))}
            </select>
          </div>

          <div className="hero__field">
            <label>Type de bien</label>
            <select name="typeId" value={filters.typeId} onChange={handleChange}>
              <option value="">Type de bien</option>
              {options.types.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>

         

          <div className="hero__field">
            <label>Ville</label>
            <select name="cityId" value={filters.cityId} onChange={handleChange}>
              <option value="">Toutes les villes</option>
              {options.cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          <div className="hero__field">
            <label>Chambres</label>
            <select name="bedrooms" value={filters.bedrooms} onChange={handleChange}>
              <option value="">Nbr. chambres</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
            </select>
          </div>

          <div className="hero__field">
            <label>Surface</label>
            <input
              type="number"
              name="surfaceMin"
              value={filters.surfaceMin}
              onChange={handleChange}
              placeholder="Surface min m²"
            />
          </div>

          <div className="hero__field">
            <label>Prix min</label>
            <input
              type="number"
              name="priceMin"
              value={filters.priceMin}
              onChange={handleChange}
              placeholder="Prix min DT"
            />
          </div>

          <div className="hero__field">
            <label>Prix max</label>
            <input
              type="number"
              name="priceMax"
              value={filters.priceMax}
              onChange={handleChange}
              placeholder="Prix max DT"
            />
          </div>

          <button
  type="button"
  className="hero__search-btn hero__search-btn--full"
  onClick={handleSearch}
  disabled={loading}
>
  {loading ? "Recherche..." : "Rechercher"}
</button>

          <div className="hero__checks">
            <label className="hero__check">
              <input
                type="checkbox"
                name="garden"
                checked={filters.garden}
                onChange={handleChange}
              />
              <span>Jardin</span>
            </label>

            <label className="hero__check">
              <input
                type="checkbox"
                name="pool"
                checked={filters.pool}
                onChange={handleChange}
              />
              <span>Piscine</span>
            </label>

            <label className="hero__check">
              <input
                type="checkbox"
                name="furnished"
                checked={filters.furnished}
                onChange={handleChange}
              />
              <span>Meublé</span>
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}