import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { LanguageContext } from "../context/LanguageContext";
import { useContext } from "react";
import { selectCartCount } from "../features/cartSlice";

export default function Navbar() {
  const { lang, setLang } = useContext(LanguageContext);
  const count = useSelector(selectCartCount);
  const nav = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg bg-light shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          My E-Commerce
        </Link>

        <div className="d-flex align-items-center gap-3">
          <select
            className="form-select"
            style={{ width: 130 }}
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="en">English</option>
            <option value="ar">العربية</option>
          </select>

          <button
            className="btn btn-outline-primary position-relative"
            onClick={() => nav("/cart")}
          >
            <i className="bi bi-cart4"></i>
            <span className="badge bg-danger text-white position-absolute top-0 start-100 translate-middle rounded-pill">
              {count}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
