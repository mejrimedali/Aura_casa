import { useEffect, useState } from "react";
import api from "../services/api";
import "./styles/ajout.css";

export default function AddProperty() {
  const [meta, setMeta] = useState({ cities: [], types: [], statuses: [] });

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

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .get("/meta")
      .then((res) => {
        setMeta({
          cities: res.data.cities || [],
          types: res.data.types || [],
          statuses: res.data.statuses || [],
        });
      })
      .catch((err) => {
        console.error("META ERROR:", err.response?.data || err.message);
        alert("Erreur chargement données");
      });
  }, []);

  function update(e) {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function submit(e) {
    e.preventDefault();

    const token = localStorage.getItem("adminToken");

    if (!token) {
      alert("Vous devez vous connecter en admin");
      window.location.href = "/admin/login";
      return;
    }

    try {
      setLoading(true);

      const fd = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        fd.append(key, value);
      });

      Array.from(images).forEach((img) => {
        fd.append("images", img);
      });

      const res = await api.post("/admin/properties", fd, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert(res.data.message || "Annonce publiée avec succès");
      window.location.href = "/admin/dashboard";
    } catch (err) {
      console.error("AJOUT ERROR:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Erreur ajout annonce");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-black min-h-screen text-white px-10 py-12">
      <form
        onSubmit={submit}
        className="max-w-5xl mx-auto bg-[#111] rounded-3xl p-8"
      >
        <h1 className="text-4xl font-serif mb-8 text-yellow-500">
          Publier une annonce
        </h1>

        <div className="grid grid-cols-2 gap-5">
          <input
            name="title"
            placeholder="Titre"
            value={form.title}
            onChange={update}
            className="input"
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Prix DT"
            value={form.price}
            onChange={update}
            className="input"
            required
          />

          <input
            name="surface_m2"
            type="number"
            placeholder="Surface m²"
            value={form.surface_m2}
            onChange={update}
            className="input"
          />

          <input
            name="bedrooms"
            type="number"
            placeholder="Chambres"
            value={form.bedrooms}
            onChange={update}
            className="input"
          />

          <input
            name="bathrooms"
            type="number"
            placeholder="Salles de bain"
            value={form.bathrooms}
            onChange={update}
            className="input"
          />

          <input
            name="garages"
            type="number"
            placeholder="Garages"
            value={form.garages}
            onChange={update}
            className="input"
          />

          <select
            name="city_id"
            value={form.city_id}
            onChange={update}
            className="input"
          >
            <option value="">Ville</option>
            {meta.cities.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            name="property_type_id"
            value={form.property_type_id}
            onChange={update}
            className="input"
            required
          >
            <option value="">Type de bien</option>
            {meta.types.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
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
            {meta.statuses.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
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
          value={form.description}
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
              <input
                type="checkbox"
                name={name}
                checked={form[name]}
                onChange={update}
              />{" "}
              {label}
            </label>
          ))}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-8 bg-yellow-500 text-black px-10 py-4 rounded-xl font-bold"
        >
          {loading ? "Publication..." : "Publier l’annonce"}
        </button>
      </form>
    </section>
  );
}