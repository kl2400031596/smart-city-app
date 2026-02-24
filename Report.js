import React, { useState } from "react";

function Report({ addReport }) {
  const [name, setName] = useState("");
  const [issue, setIssue] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = () => {
    if (!name || !issue || !desc) return;

    addReport({ name, issue, desc });

    setName("");
    setIssue("");
    setDesc("");
    alert("Report submitted!");
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Report Issue</h2>

      <div className="card p-4 col-md-6 mx-auto">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="form-control mb-3" />

        <select value={issue} onChange={(e) => setIssue(e.target.value)} className="form-control mb-3">
          <option value="">Select Issue</option>
          <option>Road</option>
          <option>Water</option>
          <option>Electricity</option>
        </select>

        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Describe issue" className="form-control mb-3"></textarea>

        <button className="btn btn-danger" onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
}

export default Report;