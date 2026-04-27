import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import "./styles/editProperty.css";

export default function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [meta, setMeta] = useState({ cities: [], types: [], statuses: [] });
  const [form, setForm] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/meta")
      .then((res) => res.json())
      .then(setMeta);

    fetch(`http://localhost:5000/api/properties/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const p = data.property;

        setForm({
          title: p.title || "",
          reference_code: p.reference_code || "",
          description: p.description || "",
          price: p.price || "",
          surface_m2: p.surface_m2 || "",
          bedrooms: p.bedrooms || "",
          bathrooms: p.bathrooms || "",
          garages: p.garages || "",
          city_id: p.city_id || "",
          property_type_id: p.property_type_id || "",
          property_status_id: p.property_status_id || "",
          is_featured: p.is_featured || false,
          is_published: p.is_published || false,
          is_furnished: p.is_furnished || false,
          has_garden: p.has_garden || false,
          has_pool: p.has_pool || false,
          has_terrace: p.has_terrace || false,
          has_elevator: p.has_elevator || false,
        });
      });
  }, [id]);

  function update(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function submit(e) {
    e.preventDefault();

    const res = await fetch(`http://localhost:5000/api/admin/properties/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Erreur modification");
      return;
    }

    alert("Annonce modifiée avec succès");
    navigate("/admin/properties");
  }

  if (!form) return <p className="edit-loading">Chargement...</p>;

  return (
    <main className="edit-property-page">
      <form className="edit-property-form" onSubmit={submit}>
        <Link to="/admin/properties" className="back-link">
          ← Retour
        </Link>

        <h1>Modifier l’annonce</h1>

        <div className="edit-grid">
          <input name="title" value={form.title} onChange={update} placeholder="Titre" />
          <input name="reference_code" value={form.reference_code} onChange={update} placeholder="Référence" />

          <input name="price" value={form.price} onChange={update} placeholder="Prix" />
          <input name="surface_m2" value={form.surface_m2} onChange={update} placeholder="Surface" />

          <input name="bedrooms" value={form.bedrooms} onChange={update} placeholder="Chambres" />
          <input name="bathrooms" value={form.bathrooms} onChange={update} placeholder="Salles de bain" />

          <select name="city_id" value={form.city_id} onChange={update}>
            <option value="">Ville</option>
            {meta.cities.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select name="property_type_id" value={form.property_type_id} onChange={update}>
            <option value="">Type</option>
            {meta.types.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>

          <select name="property_status_id" value={form.property_status_id} onChange={update}>
            <option value="">Statut</option>
            {meta.statuses.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <textarea
          name="description"
          value={form.description}
          onChange={update}
          placeholder="Description"
        />

        <div className="edit-checks">
          {[
            ["is_featured", "Premium"],
            ["is_published", "Publié"],
            ["is_furnished", "Meublé"],
            ["has_garden", "Jardin"],
            ["has_pool", "Piscine"],
            ["has_terrace", "Terrasse"],
            ["has_elevator", "Ascenseur"],
          ].map(([name, label]) => (
            <label key={name}>
              <input
                type="checkbox"
                name={name}
                checked={form[name]}
                onChange={update}
              />
              {label}
            </label>
          ))}
        </div>

        <button type="submit">Enregistrer les modifications</button>
      </form>
    </main>
  );
}