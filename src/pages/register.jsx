import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style.css";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password) {
      alert("Semua data wajib diisi!");
      return;
    }

    const userData = {
      name,
      email,
      password,
      role: "user",
    };

    localStorage.setItem("user", JSON.stringify(userData));
    alert("Registrasi berhasil! Silakan login");
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Registrasi User</h2>

        <input
          type="text"
          placeholder="Nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleRegister}>Daftar</button>

        <p style={{ marginTop: "10px" }}>
          Sudah punya akun?{" "}
          <span
            style={{ color: "#0d6efd", cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;
