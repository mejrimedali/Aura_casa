import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./styles/adminTables.css";

export default function AdminContacts() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/contacts", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
      },
    })
      .then((res) => res.json())
      .then(setContacts)
      .catch(() => alert("Erreur chargement contacts"));
  }, []);

  return (
    <main className="admin-table-page">
      <div className="admin-table-header">
        <Link to="/admin/dashboard">← Dashboard</Link>
        <h1>Contacts achat/location</h1>
        <p>Messages et demandes des clients</p>
      </div>

      <div className="admin-table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Bien</th>
              <th>Référence</th>
              <th>Client</th>
              <th>Email</th>
              <th>Téléphone</th>
              <th>Sujet</th>
              <th>Message</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {contacts.length === 0 ? (
              <tr>
                <td colSpan="8">Aucun contact.</td>
              </tr>
            ) : (
              contacts.map((c) => (
                <tr key={c.id}>
                  <td>{c.property_title || "-"}</td>
                  <td>{c.reference_code || "-"}</td>
                  <td>{c.full_name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone || "-"}</td>
                  <td>{c.subject || "-"}</td>
                  <td>{c.message}</td>
                  <td>
                    <span className="status-badge">{c.status}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}