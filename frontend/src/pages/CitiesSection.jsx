import { Link } from "react-router-dom";
import "./styles/cites.css";

// IMPORT IMAGES


const cities = [
  {
    name: "Hammam Sousse",
    image: hammam,
    link: "/biens?city=Hammam Sousse",
  },
  {
    name: "Kantaoui",
    image: kantaoui,
    link: "/biens?city=Kantaoui",
  },
  {
    name: "Chott Mariem",
    image: chott,
    link: "/biens?city=Chott Mariem",
  },
  {
    name: "Sousse Ville",
    image: sousse,
    link: "/biens?city=Sousse Ville",
  },
  {
    name: "Khzema",
    image: khezama,
    link: "/biens?city=Khzema",
  },
  {
    name: "Akouda",
    image: akouda,
    link: "/biens?city=Akouda",
  },
];

export default function CitiesSection() {
  return (
    <section className="cities">
      <div className="cities__header">
        <p>Aura Casa</p>
        <h2>Explorer par zone</h2>
        <span>Découvrez les meilleurs quartiers de Sousse</span>
      </div>

      <div className="cities__grid">
        {cities.map((city, index) => (
          <Link
            to={city.link}
            key={index}
            className="city-card"
          >
            <img src={city.image} alt={city.name} />
            <div className="overlay"></div>
            <h3>{city.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}