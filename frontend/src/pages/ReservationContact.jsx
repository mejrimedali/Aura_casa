import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./styles/reservationContact.css";

export default function ReservationContact() {
  const { id } = useParams();

  const [contactForm, setContactForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    subject: "Demande achat / location",
    message: "",
  });

  const [reservationForm, setReservationForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    appointment_date: "",
    appointment_time: "",
    notes: "",
  });

  function updateContact(e) {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  }

  function updateReservation(e) {
    setReservationForm({ ...reservationForm, [e.target.name]: e.target.value });
  }

  async function sendContact(e) {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/contact-requests", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        property_id: id,
        ...contactForm,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert("Votre demande a été envoyée");
    setContactForm({
      full_name: "",
      email: "",
      phone: "",
      subject: "Demande achat / location",
      message: "",
    });
  }

  async function sendReservation(e) {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        property_id: id,
        ...reservationForm,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert("Réservation enregistrée avec succès");
    setReservationForm({
      full_name: "",
      email: "",
      phone: "",
      appointment_date: "",
      appointment_time: "",
      notes: "",
    });
  }

  return (
    <main className="reservation-page">
      <div className="reservation-container">
        <Link to={`/biens/${id}`} className="back-link">
          ← Retour au détail
        </Link>

        <h1>Contact & Réservation</h1>
        <p className="reservation-subtitle">
          Envoyez une demande d’achat/location ou réservez une visite.
        </p>

        <div className="reservation-grid">
          <form className="reservation-card" onSubmit={sendContact}>
            <h2>Demande achat / location</h2>

            <input
              name="full_name"
              placeholder="Nom complet"
              value={contactForm.full_name}
              onChange={updateContact}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={contactForm.email}
              onChange={updateContact}
              required
            />

            <input
              name="phone"
              placeholder="Téléphone"
              value={contactForm.phone}
              onChange={updateContact}
            />

            <input
              name="subject"
              placeholder="Sujet"
              value={contactForm.subject}
              onChange={updateContact}
            />

            <textarea
              name="message"
              placeholder="Votre message"
              value={contactForm.message}
              onChange={updateContact}
              required
            />

            <button type="submit">Envoyer la demande</button>
          </form>

          <form className="reservation-card" onSubmit={sendReservation}>
            <h2>Réserver une visite</h2>

            <input
              name="full_name"
              placeholder="Nom complet"
              value={reservationForm.full_name}
              onChange={updateReservation}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={reservationForm.email}
              onChange={updateReservation}
              required
            />

            <input
              name="phone"
              placeholder="Téléphone"
              value={reservationForm.phone}
              onChange={updateReservation}
            />

            <input
              type="date"
              name="appointment_date"
              value={reservationForm.appointment_date}
              onChange={updateReservation}
              required
            />

            <input
              type="time"
              name="appointment_time"
              value={reservationForm.appointment_time}
              onChange={updateReservation}
              required
            />

            <textarea
              name="notes"
              placeholder="Notes"
              value={reservationForm.notes}
              onChange={updateReservation}
            />

            <button type="submit">Réserver</button>
          </form>
        </div>
      </div>
    </main>
  );
}