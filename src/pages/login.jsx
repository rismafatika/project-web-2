import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    // LOGIN USER (HASIL REGISTER)
    if (
      savedUser &&
      email === savedUser.email &&
      password === savedUser.password
    ) {
      navigate("/user");
    }
    // LOGIN ADMIN
    else if (email === "admin@gmail.com" && password === "admin123") {
      navigate("/admin");
    }
    // SALAH
    else {
      setError("Email atau password salah!");
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Login Travel</h2>

        {error && (
          <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>
        )}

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

        <button onClick={handleLogin}>Masuk</button>

        <p style={{ marginTop: "10px" }}>
          Belum punya akun?{" "}
          <span
            style={{ color: "#0d6efd", cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Daftar
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
