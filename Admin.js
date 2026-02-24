import React from "react";

function Admin({ reports }) {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Admin Panel</h2>

      {reports.length === 0 ? (
        <p className="text-center">No reports yet</p>
      ) : (
        <div className="row">
          {reports.map((r, i) => (
            <div key={i} className="col-md-4">
              <div className="card p-3 mb-3">
                <h5>{r.name}</h5>
                <p><b>Issue:</b> {r.issue}</p>
                <p>{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Admin;