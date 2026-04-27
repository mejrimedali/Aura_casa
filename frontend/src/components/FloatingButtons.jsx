import { FaPhoneAlt } from "react-icons/fa";
import { IoChevronUp } from "react-icons/io5";
import "./styles/FloatingButtons.css";

export default function FloatingButtons() {
  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      {/* CALL BUTTON */}
      <a href="tel:+21693166160" className="floating-btn call-btn">
        <FaPhoneAlt />
      </a>

      {/* SCROLL TOP */}
      <button className="floating-btn top-btn" onClick={scrollTop}>
        <IoChevronUp />
      </button>
    </>
  );
}