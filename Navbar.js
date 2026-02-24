import React from "react";

function Navbar({ setPage }) {
  return (
    <nav className="navbar navbar-dark px-4 shadow">
      <h3 className="fw-bold text-white">🌆 Smart City</h3>

      <div className="ms-auto">
        <button className="btn btn-outline-light mx-2" onClick={() => setPage("home")}>Home</button>
        <button className="btn btn-outline-light mx-2" onClick={() => setPage("services")}>Services</button>
        <button className="btn btn-outline-light mx-2" onClick={() => setPage("report")}>Report</button>
        <button className="btn btn-warning mx-2" onClick={() => setPage("admin")}>Admin</button>
      </div>
    </nav>
  );
}

export default Navbar;