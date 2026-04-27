import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./styles/adminTables.css";

export default function AdminReservations() {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/reservations", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
      },
    })
      .then((res) => res.json())
      .then(setReservations)
      .catch(() => alert("Erreur chargement réservations"));
  }, []);

  return (
    <main className="admin-table-page">
      <div className="admin-table-header">
        <Link to="/admin/dashboard">← Dashboard</Link>
        <h1>Réservations</h1>
        <p>Liste des demandes de visite clients</p>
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
              <th>Date</th>
              <th>Heure</th>
              <th>Status</th>
              <th>Notes</th>
            </tr>
          </thead>

          <tbody>
            {reservations.length === 0 ? (
              <tr>
                <td colSpan="9">Aucune réservation.</td>
              </tr>
            ) : (
              reservations.map((r) => (
                <tr key={r.id}>
                  <td>{r.property_title || "-"}</td>
                  <td>{r.reference_code || "-"}</td>
                  <td>{r.full_name}</td>
                  <td>{r.email}</td>
                  <td>{r.phone || "-"}</td>
                  <td>{r.appointment_date}</td>
                  <td>{r.appointment_time}</td>
                  <td>
                    <span className="status-badge">{r.status}</span>
                  </td>
                  <td>{r.notes || "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}