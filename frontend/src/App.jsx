import { BrowserRouter, Routes, Route } from "react-router-dom";
import Animais from "./pages/Animais";
import Cuidados from "./pages/Cuidados";
import Menu from "./components/Menu";

export default function App() {
  return (
    <BrowserRouter>

      {/* MENU SEM CONTAINER */}
      <Menu />

      {/* CONTAINER CENTRALIZADO*/}
      <div
        style={{
          width: "100%",
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "40px 20px",
        }}
      >
        <Routes>
          <Route path="/animais" element={<Animais />} />
          <Route path="/cuidados" element={<Cuidados />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
