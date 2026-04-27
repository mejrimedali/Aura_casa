import { useEffect, useState } from "react";
import "./styles/ajout.css";

export default function AddTerrain() {
  const [meta, setMeta] = useState({ cities: [], types: [], statuses: [] });
  const [images, setImages] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    surface_m2: "",
    land_surface_m2: "",
    city_id: "",
    property_type_id: "",
    property_status_id: "",
    is_featured: false,
    is_published: true,
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/meta")
      .then((res) => res.json())
      .then((data) => {
        setMeta({
          cities: data.cities || [],
          statuses: data.statuses || [],
          types: (data.types || []).filter((t) => t.name === "Terrain"),
        });
      });
  }, []);

  function update(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function submit(e) {
    e.preventDefault();

    const fd = new FormData();

    Object.entries({
      ...form,
      bedrooms: 0,
      bathrooms: 0,
      garages: 0,
      is_furnished: false,
      has_garden: false,
      has_pool: false,
      has_terrace: false,
      has_elevator: false,
    }).forEach(([key, value]) => fd.append(key, value));

    Array.from(images).forEach((img) => fd.append("images", img));

    const res = await fetch("http://localhost:5000/api/admin/properties", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
      },
      body: fd,
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Erreur ajout terrain");
      return;
    }

    alert("Terrain ajouté avec succès");
    window.location.href = "/admin/dashboard";
  }

  return (
    <section className="bg-black min-h-screen text-white px-10 py-12">
      <form onSubmit={submit} className="max-w-5xl mx-auto bg-[#111] rounded-3xl p-8">
        <h1 className="text-4xl font-serif mb-8 text-yellow-500">
          Ajouter un terrain
        </h1>

        <div className="grid grid-cols-2 gap-5">
          <input name="title" placeholder="Titre" onChange={update} className="input" required />

          <input name="price" placeholder="Prix DT" onChange={update} className="input" required />

          <input name="surface_m2" placeholder="Surface m²" onChange={update} className="input" />

          <input name="land_surface_m2" placeholder="Surface terrain m²" onChange={update} className="input" />

          <select name="city_id" onChange={update} className="input">
            <option value="">Ville</option>
            {meta.cities.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select name="property_type_id" onChange={update} className="input" required>
            <option value="">Type</option>
            {meta.types.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>

          <select name="property_status_id" onChange={update} className="input" required>
            <option value="">Statut</option>
            {meta.statuses.map((s) => (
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

        <label className="mt-6">
          <input type="checkbox" name="is_featured" onChange={update} />
          Premium
        </label>

        <button type="submit" className="mt-8 bg-yellow-500 text-black px-10 py-4 rounded-xl font-bold">
          Publier le terrain
        </button>
      </form>
    </section>
  );
}