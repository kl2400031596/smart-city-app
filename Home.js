import React from "react";

function Home({ setPage }) {
  return (
    <div className="container mt-5 text-center">

      <h1 className="mb-4 fw-bold">Smart City Dashboard</h1>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="card p-4">
            <h3>🏥</h3>
            <h5>Public Services</h5>
            <button className="btn btn-outline-primary" onClick={() => setPage("services")}>
              Explore
            </button>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4">
            <h3>⚠️</h3>
            <h5>Report Issue</h5>
            <button className="btn btn-outline-danger" onClick={() => setPage("report")}>
              Report
            </button>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4">
            <h3>💬</h3>
            <h5>Admin View</h5>
            <button className="btn btn-outline-warning" onClick={() => setPage("admin")}>
              Go Admin
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;