import { Link, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Kontak from "./pages/Kontak";
import About from "./pages/About";
import Login from "./pages/Login";

function App() {
  const navStyle = {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    backgroundColor: "#282c34",
    padding: "15px",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  };

  return (
    <div>
      <nav style={navStyle}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/kontak" style={linkStyle}>Kontak</Link>
        <Link to="/about" style={linkStyle}>About Us</Link>
        <Link to="/login" style={linkStyle}>Login</Link>
      </nav>

      <div style={{ padding: "30px", textAlign: "center" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kontak" element={<Kontak />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
