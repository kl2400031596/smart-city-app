import React, { useState } from "react";

function Services() {
  const [selected, setSelected] = useState("");

  const services = [
    "Hospitals",
    "Transport",
    "Schools",
    "Water Supply",
    "Electricity",
    "Roads"
  ];

  return (
    <div className="container mt-5 text-center">
      <h2 className="mb-4">Select a Service</h2>

      <div className="row justify-content-center">
        {services.map((s, i) => (
          <div key={i} className="col-md-4 mb-3">
            <div
              className={`card p-3 ${
                selected === s ? "border border-warning" : ""
              }`}
              style={{ cursor: "pointer" }}
              onClick={() => setSelected(s)}
            >
              <h5>{s}</h5>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="mt-4">
          <h4>✅ Selected: {selected}</h4>
        </div>
      )}
    </div>
  );
}

export default Services;