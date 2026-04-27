import "./styles/Footer.css";
import logo from "../assets/logo.png.png";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <div className="footer__brand">
              <img src={logo} alt="Aura Casa" className="footer__logo" />
              <div>
                <h2>Aura Casa</h2>
                <p>Luxury Real Estate</p>
              </div>
            </div>

            <p className="footer__description">
              Découvrez une sélection exclusive de biens immobiliers haut de
              gamme: villas, appartements de prestige, résidences modernes et
              investissements d’exception.
            </p>
          </div>

          <div className="footer__col">
            <h3>Navigation</h3>
            <a href="#">Accueil</a>
            <a href="#">Biens</a>
            <a href="#">Services</a>
            <a href="#">À propos</a>
            <a href="#">Contact</a>
          </div>

          <div className="footer__col">
            <h3>Services</h3>
            <a href="#">Acheter un bien</a>
            <a href="#">Vendre un bien</a>
            <a href="">Location premium</a>
            <a href="#">Estimation</a>
            <a href="#">Conseil immobilier</a>
          </div>

          <div className="footer__col">
            <h3>Contact</h3>
            <p>Sousse, Tunisie</p>
            <p>+216 93 166 160</p>
            <p>auraacasaa@gmail.com</p>

            <div className="footer__socials">
              <a href="https://www.facebook.com/profile.php?id=61572093001974&__cft__[0]=AZbEq6ilvwFITq_gRB9pp4PLZPX2xAHSJnnG11seNLaqEl-4YO-7-ToKhvY4i9Uu_HVWCjshNSbiMq_2ABk_0Vmv5ES4CzSSySLmx9ac1BH0Tam4o2lOCQy5bHVIdlwuNmfFAl25j3ULz5s8ik7ZQIk3M5xqCjTRxJvH2D_IpQZluar9_aUNQcLZIm5srXOjFGs4RaILsXnLPdIs2KyAIJRF&__tn__=-UC%2CP-R" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="https://www.instagram.com/aura_casa_immo?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" aria-label="Instagram">
                <FaInstagram />
              </a>
              
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Aura Casa. Tous droits réservés.</p>

          <div className="footer__legal">
            <a href="#">Politique de confidentialité</a>
            <a href="#">Conditions d’utilisation</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}