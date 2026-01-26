import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style.css";

function UserDashboard() {
  const [paket, setPaket] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("paketWisata")) || [];
    setPaket(data);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">En'Three Travel</h2>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1>Temukan Liburan Impianmu ✈️</h1>
        <p>Paket wisata terbaik dengan harga terjangkau</p>
      </section>

      {/* PAKET WISATA */}
      <section className="paket-section">
        <h2 className="section-title">Paket Wisata Populer</h2>

        <div className="paket-container">
          {paket.length === 0 ? (
            <p className="empty-text">Belum ada paket wisata 😢</p>
          ) : (
            paket.map((item) => (
              <div className="paket-card" key={item.id}>
                <img
                  src={item.gambar || "https://via.placeholder.com/300"}
                  alt={item.nama}
                  className="paket-img"
                />

                <div className="paket-info">
                  <h3>{item.nama}</h3>
                  <p className="lokasi">{item.lokasi}</p>
                  <h4 className="harga">Rp {item.harga}</h4>

                  <button className="booking-btn">Booking</button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}

export default UserDashboard;
