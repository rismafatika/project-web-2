import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import "../style.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [paket, setPaket] = useState([]);
  const [nama, setNama] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [harga, setHarga] = useState("");

  const handleLogout = () => {
    navigate("/");
  };

  const tambahPaket = () => {
    if (!nama || !lokasi || !harga) return alert("Lengkapi data!");

    setPaket([
      ...paket,
      {
        id: Date.now(),
        nama,
        lokasi,
        harga,
      },
    ]);

    setNama("");
    setLokasi("");
    setHarga("");
  };

  const hapusPaket = (id) => {
    setPaket(paket.filter((item) => item.id !== id));
  };

  return (
    <div className="admin-container">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <h2>🌍 En'Three</h2>
        <ul>
          <li>
            <NavLink to="/admin" className="nav-link">
              📊 Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/paket" className="nav-link">
              🧳 Paket Wisata
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/transaksi" className="nav-link">
              💳 Transaksi
            </NavLink>
          </li>
        </ul>
      </aside>

      {/* MAIN */}
      <main className="admin-main">
        {/* HEADER */}
        <header className="admin-topbar">
          <h3>📊 Admin Dashboard</h3>
          <button className="logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </header>

        {/* STATS */}
        <section className="admin-stats">
          <div className="stat-card">
            <h4>{paket.length}</h4>
            <p>🧳 Total Paket</p>
          </div>
          <div className="stat-card">
            <h4>0</h4>
            <p>👤 User</p>
          </div>
          <div className="stat-card">
            <h4>0</h4>
            <p>📑 Booking</p>
          </div>
        </section>

        {/* FORM */}
        <section className="admin-form">
          <h3>➕ Tambah Paket Wisata</h3>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Nama Paket"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
            <input
              type="text"
              placeholder="Lokasi"
              value={lokasi}
              onChange={(e) => setLokasi(e.target.value)}
            />
            <input
              type="number"
              placeholder="Harga"
              value={harga}
              onChange={(e) => setHarga(e.target.value)}
            />
            <button onClick={tambahPaket}>💾 Simpan</button>
          </div>
        </section>

        {/* TABLE */}
        <section className="admin-table">
          <h3>📋 Daftar Paket Wisata</h3>

          {paket.length === 0 ? (
            <p className="empty">Belum ada paket wisata 😴</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Lokasi</th>
                  <th>Harga</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {paket.map((item) => (
                  <tr key={item.id}>
                    <td>{item.nama}</td>
                    <td>{item.lokasi}</td>
                    <td>Rp {item.harga}</td>
                    <td>
                      <button
                        className="btn-delete"
                        onClick={() => hapusPaket(item.id)}
                      >
                        🗑️ Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
