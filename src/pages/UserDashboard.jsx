import { useEffect, useState } from "react";
import "../style.css";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const [paket, setPaket] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("paketWisata")) || [];
    setPaket(data);
  }, []);
  const navigate = useNavigate();

  const handleLogout = () => {
  localStorage.removeItem("user"); // hapus data login user
  navigate("/");
};

  return (
    <>
      {/* NAVBAR */}
      <div className="navbar">
        <h2>Travelin</h2>
        <button className="logout-btn" onClick={handleLogout}>
  Logout
</button>

      </div>

      {/* HERO */}
      <div className="hero">
        <h1>Temukan Liburan Impianmu</h1>
        <p>Paket wisata terbaik dengan harga terjangkau</p>
      </div>

      {/* CONTENT */}
      <div className="paket-container">
        {paket.length === 0 ? (
          <p>Belum ada paket wisata</p>
        ) : (
          paket.map((item) => (
            <div className="paket-card" key={item.id}>
              <h3>{item.nama}</h3>
              <p>{item.lokasi}</p>
              <h4>Rp {item.harga}</h4>
              <button>Booking</button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default UserDashboard;
