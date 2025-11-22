import { Link } from "react-router-dom";

export default function Menu() {
  return (
    <nav style={{
      background: "#111",
      padding: "15px",
      marginBottom: "20px",
      display: "flex",
      gap: "20px",
    }}>
      <Link to="/animais" style={{ color: "white", textDecoration: "none", fontSize: "18px" }}>
        🐾 Animais
      </Link>

      <Link to="/cuidados" style={{ color: "white", textDecoration: "none", fontSize: "18px" }}>
        🩺 Cuidados
      </Link>
    </nav>
  );
}
