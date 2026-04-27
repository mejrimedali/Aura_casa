import { useEffect, useState } from "react";
import "../pages/styles/ajout.css";

export default function AddLocation() {
  const [meta, setMeta] = useState({ cities: [], types: [], statuses: [] });
  const [images, setImages] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    surface_m2: "",
    bedrooms: "",
    bathrooms: "",
    garages: "",
    city_id: "",
    property_type_id: "",
    property_status_id: "",
    is_featured: false,
    is_published: true,
    is_furnished: false,
    has_garden: false,
    has_pool: false,
    has_terrace: false,
    has_elevator: false,
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/meta")
      .then((res) => res.json())
      .then((data) => {
        const locationStatus = (data.statuses || []).find((s) => s.slug === "location");

        setMeta({
          cities: data.cities || [],
          types: data.types || [],
          statuses: data.statuses || [],
        });

        setForm((prev) => ({
          ...prev,
          property_status_id: locationStatus ? locationStatus.id : "",
        }));
      });
  }, []);

  function update(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function submit(e) {
    e.preventDefault();

    const token = localStorage.getItem("adminToken");

    if (!token) {
      alert("Connectez-vous en admin");
      return;
    }

    const fd = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      fd.append(key, value);
    });

    Array.from(images).forEach((img) => {
      fd.append("images", img);
    });

    const res = await fetch("http://localhost:5000/api/admin/properties", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: fd,
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Erreur ajout location");
      return;
    }

    alert("Location ajoutée avec succès");
    window.location.href = "/admin/dashboard";
  }

  return (
    <section className="bg-black min-h-screen text-white px-10 py-12">
      <form onSubmit={submit} className="max-w-5xl mx-auto bg-[#111] rounded-3xl p-8">
        <h1 className="text-4xl font-serif mb-8 text-yellow-500">
          Ajouter une location
        </h1>

        <div className="grid grid-cols-2 gap-5">
          <input name="title" placeholder="Titre" onChange={update} className="input" required />
          <input name="price" placeholder="Prix location DT" onChange={update} className="input" required />

          <input name="surface_m2" placeholder="Surface m²" onChange={update} className="input" />
          <input name="bedrooms" placeholder="Chambres" onChange={update} className="input" />

          <input name="bathrooms" placeholder="Salles de bain" onChange={update} className="input" />
          <input name="garages" placeholder="Garages" onChange={update} className="input" />

          <select name="city_id" onChange={update} className="input">
            <option value="">Ville</option>
            {meta.cities.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select name="property_type_id" onChange={update} className="input" required>
            <option value="">Type de bien</option>
            {meta.types.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>

          <select
            name="property_status_id"
            value={form.property_status_id}
            onChange={update}
            className="input"
            required
          >
            <option value="">Statut</option>
            {meta.statuses
              .filter((s) => s.slug === "location")
              .map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
          </select>

          <input
            type="file"
            multiple
            onChange={(e) => setImages(e.target.files)}
            className="input"
          />
        </div>

        <textarea
          name="description"
          placeholder="Description"
          onChange={update}
          className="input w-full mt-5 h-36"
          required
        />

        <div className="flex gap-6 mt-6 flex-wrap">
          {[
            ["is_featured", "Premium"],
            ["is_furnished", "Meublé"],
            ["has_garden", "Jardin"],
            ["has_pool", "Piscine"],
            ["has_terrace", "Terrasse"],
            ["has_elevator", "Ascenseur"],
          ].map(([name, label]) => (
            <label key={name}>
              <input type="checkbox" name={name} onChange={update} /> {label}
            </label>
          ))}
        </div>

        <button type="submit" className="mt-8 bg-yellow-500 text-black px-10 py-4 rounded-xl font-bold">
          Publier la location
        </button>
      </form>
    </section>
  );
}